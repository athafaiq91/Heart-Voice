from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import os
import numpy as np
import pandas as pd

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.joblib")

# Pipeline menuntut DataFrame dengan nama kolom persis seperti data latih UCI Cleveland.
# Kolom 'thalch' mempertahankan ejaan asli dataset, sedangkan kategori dipetakan ke label string.
COLUMNS = [
    "age", "sex", "dataset", "cp", "trestbps", "chol", "fbs", "restecg",
    "thalch", "exang", "oldpeak", "slope", "ca", "thal",
]

_model = None


def load_model():
    global _model
    if _model is None:
        try:
            _model = joblib.load(MODEL_PATH)
        except Exception as e:
            raise HTTPException(status_code=503, detail=f"Model belum siap: {e}")
    return _model


app = FastAPI(title="HeartVoice ML")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictRequest(BaseModel):
    age: float = Field(..., ge=15, le=120)
    # sex: 1=laki-laki, 0=perempuan (label 'Male'/'Female' dikirim ke model)
    sex: int = Field(..., ge=0, le=1)
    dataset: str = Field(default="Cleveland")
    cp: int = Field(..., ge=0, le=3)
    trestbps: float = Field(..., ge=50, le=300)
    chol: float = Field(..., ge=50, le=1000)
    fbs: int = Field(..., ge=0, le=1)
    restecg: int = Field(..., ge=0, le=2)
    thalach: float = Field(..., ge=50, le=250)
    exang: int = Field(..., ge=0, le=1)
    oldpeak: float = Field(..., ge=0, le=10)
    # slope: 0=upsloping, 1=flat(flatsloping), 3=downsloping
    slope: int = Field(..., ge=0, le=3)
    ca: int = Field(..., ge=0, le=3)
    # thal: 3=normal, 6=fixed defect, 7=reversable defect
    thal: int = Field(..., ge=0, le=7)


class PredictResponse(BaseModel):
    prediction: int
    probability: float


CP_LABELS = {0: "typical angina", 1: "atypical angina", 2: "non-anginal", 3: "asymptomatic"}
RESTEcg_LABELS = {0: "normal", 1: "st-t abnormality", 2: "lv hypertrophy"}
SLOPE_LABELS = {0: "upsloping", 1: "flat", 3: "downsloping"}
THAL_LABELS = {3: "normal", 6: "fixed defect", 7: "reversable defect"}


def to_frame(req: PredictRequest) -> pd.DataFrame:
    row = {
        "age": req.age,
        "sex": "Male" if req.sex == 1 else "Female",
        "dataset": req.dataset,
        "cp": CP_LABELS.get(req.cp),
        "trestbps": req.trestbps,
        "chol": req.chol,
        "fbs": bool(req.fbs == 1),
        "restecg": RESTEcg_LABELS.get(req.restecg),
        "thalch": req.thalach,
        "exang": bool(req.exang == 1),
        "oldpeak": req.oldpeak,
        "slope": SLOPE_LABELS.get(req.slope),
        "ca": req.ca,
        "thal": THAL_LABELS.get(req.thal),
    }
    # OneHotEncoder(handle_unknown='ignore') pada pipeline mengabaikan label yang tidak dikenal.
    return pd.DataFrame([row], columns=COLUMNS)


def _score_to_proba(decision: float) -> float:
    # SVC dilatih dengan probability=False sehingga tidak menyediakan predict_proba().
    # Jarak hyperplane decision_function diubah ke rentang (0, 1) memakai fungsi sigmoid.
    return float(1.0 / (1.0 + np.exp(-decision)))


@app.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    model = load_model()
    try:
        df = to_frame(req)
        y_hat = int(model.predict(df)[0])
        decision = float(model.decision_function(df)[0])
        proba = _score_to_proba(decision)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    return PredictResponse(prediction=y_hat, probability=round(proba, 4))
