"""Regression & contract tests for HeartVoice FastAPI backend."""

import json
import os
import time
import unittest
from fastapi.testclient import TestClient

from api.index import app as vercel_app
from backend.main import _encode_features, app, load_model, PredictRequest


SAMPLE_PATH = os.path.join(os.path.dirname(__file__), "sample_request.json")


class TestHeartVoiceApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(SAMPLE_PATH, "r", encoding="utf-8") as f:
            cls.positive_sample = json.load(f)
        cls.negative_sample = {
            "age": 42,
            "sex": 0,
            "cp": 2,
            "trestbps": 116,
            "chol": 182,
            "fbs": 0,
            "restecg": 0,
            "thalach": 176,
            "exang": 0,
            "oldpeak": 0.0,
            "slope": 0,
            "ca": 0,
            "thal": 3,
        }

    def test_lifespan_preloads_model_and_matches_original_svc(self):
        with TestClient(app) as client:
            health = client.get("/health")
            self.assertEqual(health.status_code, 200, health.text)
            self.assertEqual(health.json(), {"status": "ok", "model_loaded": True})

            t0 = time.perf_counter()
            res = client.post("/predict", json=self.positive_sample)
            elapsed_ms = (time.perf_counter() - t0) * 1000

            self.assertEqual(res.status_code, 200, res.text)
            body = res.json()
            # Cocokkan persis dengan output model.joblib asli (prediction=1, probability=0.5519).
            self.assertEqual(body["prediction"], 1)
            self.assertEqual(body["probability"], 0.5519)
            self.assertLess(elapsed_ms, 200.0)

    def test_feature_encoding_produces_29_columns(self):
        model = load_model()
        vec = _encode_features(PredictRequest(**self.positive_sample), model)
        self.assertEqual(len(vec), 29)

    def test_negative_and_boundary_samples(self):
        with TestClient(app) as client:
            res_neg = client.post("/predict", json=self.negative_sample)
            self.assertEqual(res_neg.status_code, 200, res_neg.text)
            self.assertEqual(res_neg.json()["prediction"], 0)

            boundary = dict(
                self.negative_sample,
                age=18,
                trestbps=70,
                chol=85,
                thalach=60,
                oldpeak=6.5,
            )
            res_bound = client.post("/predict", json=boundary)
            self.assertEqual(res_bound.status_code, 200, res_bound.text)

    def test_invalid_and_incomplete_payloads_return_422(self):
        with TestClient(app) as client:
            incomplete = client.post("/predict", json={"age": 54})
            self.assertEqual(incomplete.status_code, 422)

            for field, bad_val in [
                ("age", 17),
                ("age", 95),
                ("trestbps", 300),
                ("chol", 1000),
                ("thalach", 250),
                ("oldpeak", 8.0),
            ]:
                out_of_range = client.post(
                    "/predict", json=dict(self.positive_sample, **{field: bad_val})
                )
                self.assertEqual(out_of_range.status_code, 422, f"{field}={bad_val}")

    def test_vercel_entrypoint_strips_api_prefix(self):
        for target_app in (app, vercel_app):
            with TestClient(target_app) as client:
                health = client.get("/api/health")
                self.assertEqual(health.status_code, 200, health.text)
                self.assertEqual(health.json(), {"status": "ok", "model_loaded": True})

                pred = client.post("/api/predict", json=self.positive_sample)
                self.assertEqual(pred.status_code, 200, pred.text)
                self.assertEqual(pred.json()["prediction"], 1)
                self.assertEqual(pred.json()["probability"], 0.5519)


if __name__ == "__main__":
    unittest.main()
