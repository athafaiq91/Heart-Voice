from contextlib import asynccontextmanager
import json
import math
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model_params.json")

_model: dict | None = None
_model_error: str | None = None


def load_model() -> dict:
    global _model, _model_error
    if _model is None:
        try:
            with open(MODEL_PATH, "r", encoding="utf-8") as f:
                _model = json.load(f)
            _model_error = None
        except Exception as e:
            _model_error = str(e)
            raise HTTPException(status_code=503, detail=f"Model belum siap: {e}")
    return _model


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Muat parameter JSON saat startup agar request /predict pertama bebas jeda cold-start.
    try:
        load_model()
    except HTTPException:
        pass
    yield


app = FastAPI(title="HeartVoice ML", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictRequest(BaseModel):
    # Batas klinis mencegah ekstrapolasi ekstrem pada kernel RBF di luar distribusi data latih.
    age: float = Field(..., ge=18, le=90)
    # sex: 1=laki-laki, 0=perempuan (dipetakan ke 'Male'/'Female' sesuai data latih).
    sex: int = Field(..., ge=0, le=1)
    # Default 'Cleveland' karena seluruh kode kategorikal form mengikuti skema UCI Cleveland.
    dataset: str = Field(default="Cleveland")
    cp: int = Field(..., ge=0, le=3)
    trestbps: float = Field(..., ge=70, le=220)
    chol: float = Field(..., ge=85, le=600)
    fbs: int = Field(..., ge=0, le=1)
    restecg: int = Field(..., ge=0, le=2)
    thalach: float = Field(..., ge=60, le=210)
    exang: int = Field(..., ge=0, le=1)
    oldpeak: float = Field(..., ge=0, le=6.5)
    # slope: 0=upsloping, 1=flat, 3=downsloping (dataset sumber melompati kode 2).
    slope: int = Field(..., ge=0, le=3)
    ca: int = Field(..., ge=0, le=3)
    # thal: 3=normal, 6=fixed defect, 7=reversable defect.
    thal: int = Field(..., ge=0, le=7)


class PredictResponse(BaseModel):
    prediction: int
    probability: float


CP_LABELS = {0: "typical angina", 1: "atypical angina", 2: "non-anginal", 3: "asymptomatic"}
RESTECG_LABELS = {0: "normal", 1: "st-t abnormality", 2: "lv hypertrophy"}
SLOPE_LABELS = {0: "upsloping", 1: "flat", 3: "downsloping"}
THAL_LABELS = {3: "normal", 6: "fixed defect", 7: "reversable defect"}


def _encode_features(req: PredictRequest, model: dict) -> list[float]:
    # Urutan fitur mengikuti ColumnTransformer saat training: 6 numerik terstandarisasi lalu one-hot kategorikal.
    num_raw = [
        float(req.age),
        float(req.trestbps),
        float(req.chol),
        float(req.thalach),  # Kolom 'thalch' pada data latih.
        float(req.oldpeak),
        float(req.ca),
    ]
    means = model["scaler_mean"]
    scales = model["scaler_scale"]
    vec = [(x - m) / s for x, m, s in zip(num_raw, means, scales)]

    cat_values = [
        "Male" if req.sex == 1 else "Female",
        req.dataset,
        CP_LABELS.get(req.cp, ""),
        bool(req.fbs == 1),
        RESTECG_LABELS.get(req.restecg, ""),
        bool(req.exang == 1),
        SLOPE_LABELS.get(req.slope, ""),
        THAL_LABELS.get(req.thal, ""),
    ]
    for val, cats in zip(cat_values, model["categories"]):
        # Samakan ke string agar nilai boolean ('True'/'False') cocok dengan kategori JSON.
        val_str = str(val)
        for cat in cats:
            vec.append(1.0 if val_str == str(cat) else 0.0)
    return vec


def _svc_decision(vec: list[float], model: dict) -> float:
    # Evaluasi kernel RBF: sum(dual_coef_i * exp(-gamma * ||x - sv_i||^2)) + intercept.
    gamma = model["svc_gamma"]
    total = float(model["svc_intercept"])
    for coef, sv in zip(model["svc_dual_coef"], model["svc_support_vectors"]):
        sq_dist = sum((a - b) * (a - b) for a, b in zip(vec, sv))
        total += coef * math.exp(-gamma * sq_dist)
    return total


def _score_to_proba(decision: float) -> float:
    # Konversi skor hyperplane SVC ke rentang (0, 1) memakai fungsi sigmoid.
    return float(1.0 / (1.0 + math.exp(-decision)))


# Rute tanpa prefix dipakai proxy vite lokal, sedangkan prefix /api dipakai Vercel Services.
@app.get("/health")
@app.get("/api/health")
def health():
    if _model is not None:
        return {"status": "ok", "model_loaded": True}
    return JSONResponse(
        status_code=503,
        content={"status": "degraded", "model_loaded": False, "detail": _model_error},
    )


@app.post("/predict", response_model=PredictResponse)
@app.post("/api/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    model = load_model()
    try:
        vec = _encode_features(req, model)
        decision = _svc_decision(vec, model)
        # Ambang decision > 0 setara dengan probabilitas sigmoid > 50%.
        y_hat = 1 if decision > 0 else 0
        proba = _score_to_proba(decision)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    return PredictResponse(prediction=y_hat, probability=round(proba, 4))
