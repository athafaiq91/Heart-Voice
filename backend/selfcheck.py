"""Runnable check: python backend/selfcheck.py (pakai .venv313)

Cek endpoint /predict dengan model asli (Pipeline UCI 14 kolom).
"""
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)

# 1. sample realistis (positive class pada data Cleveland)
positive = {
    "age": 63, "sex": 1, "cp": 3, "trestbps": 145, "chol": 233,
    "fbs": 1, "restecg": 0, "thalach": 150, "exang": 0,
    "oldpeak": 2.3, "slope": 3, "ca": 0, "thal": 7,
}
r = client.post("/predict", json=positive)
print("status:", r.status_code)
if r.status_code == 503:
    print("belum ada model.joblib:", r.json()["detail"])
else:
    assert r.status_code == 200, r.text
    body = r.json()
    print("positive ->", body)
    assert body["prediction"] in (0, 1)
    assert 0.0 <= body["probability"] <= 1.0

    # 2. sample sehat (negative)
    negative = {
        "age": 45, "sex": 0, "cp": 2, "trestbps": 120, "chol": 195,
        "fbs": 0, "restecg": 0, "thalach": 180, "exang": 0,
        "oldpeak": 0.0, "slope": 1, "ca": 0, "thal": 3,
    }
    r2 = client.post("/predict", json=negative)
    assert r2.status_code == 200, r2.text
    print("negative ->", r2.json())

    # 3. payload tak lengkap -> 422
    r3 = client.post("/predict", json={"age": 54})
    assert r3.status_code == 422, r3.status_code
    print("OK: payload tak lengkap -> 422")

print("ALL PASSED")
