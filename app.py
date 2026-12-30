import os
import json
import joblib
import numpy as np
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model_artifacts")

model = joblib.load(os.path.join(MODEL_DIR, "model.joblib"))
scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.joblib"))
le_band = joblib.load(os.path.join(MODEL_DIR, "label_encoder.joblib"))

with open(os.path.join(MODEL_DIR, "metrics.json"), "r", encoding="utf-8") as f:
    METRICS = json.load(f)

FEATURE_COLS = METRICS["feature_cols"]


@app.route("/")
def index():
    return render_template("index.html", metrics=METRICS)


@app.route("/api/metrics", methods=["GET"])
def api_metrics():
    return jsonify(METRICS)


@app.route("/api/predict", methods=["POST"])
def api_predict():
    try:
        data = request.get_json(force=True)
        band_raw = data.get("Observation_Band", "L-Band")
        try:
            band_enc = int(le_band.transform([band_raw])[0])
        except Exception:
            band_enc = 0

        vals = [
            float(data.get("Mean_Integrated", 116.5)),
            float(data.get("SD_Integrated", 47.3)),
            float(data.get("Kurtosis_Integrated", 0.21)),
            float(data.get("Skewness_Integrated", 0.38)),
            float(data.get("Mean_DMSNR", 3.3)),
            float(data.get("SD_DMSNR", 23.2)),
            float(data.get("Kurtosis_DMSNR", 8.86)),
            float(data.get("Skewness_DMSNR", 73.7)),
            band_enc,
        ]

        X_in = np.array([vals], dtype=float)
        X_scaled = scaler.transform(X_in)
        pred = int(model.predict(X_scaled)[0])
        proba = model.predict_proba(X_scaled)[0]

        p_noise = round(float(proba[0]) * 100, 2)
        p_pulsar = round(float(proba[1]) * 100, 2)
        confidence = max(p_noise, p_pulsar)

        if confidence >= 90:
            certainty_label = "Sangat Yakin (High Confidence)"
        elif confidence >= 70:
            certainty_label = "Cukup Yakin (Moderate Confidence)"
        else:
            certainty_label = "Ragu-ragu / Perlu Verifikasi (Low Confidence)"

        return jsonify({
            "prediction": pred,
            "label": "Pulsar Star (Bintang Neutron)" if pred == 1 else "Noise / Non-Pulsar (RFI)",
            "proba_noise": p_noise,
            "proba_pulsar": p_pulsar,
            "confidence": confidence,
            "certainty_label": certainty_label,
            "scaled_features": {col: round(float(v), 3) for col, v in zip(FEATURE_COLS, X_scaled[0])}
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    app.run(debug=True, port=5000)
