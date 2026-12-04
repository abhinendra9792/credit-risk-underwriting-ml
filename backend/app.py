import os
import joblib
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Resolve relative path to models/model_pipeline.joblib
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.abspath(os.path.join(BASE_DIR, "..", "models", "model_pipeline.joblib"))

# Load the complete fitted pipeline once at startup
model_pipeline = joblib.load(MODEL_PATH)

REQUIRED_NUMERIC = [
    "person_age",
    "person_income",
    "person_emp_length",
    "loan_amnt",
    "loan_int_rate",
    "loan_percent_income",
    "cb_person_cred_hist_length",
]

REQUIRED_CATEGORICAL = [
    "person_home_ownership",
    "loan_intent",
    "loan_grade",
    "cb_person_default_on_file",
]

ALL_FEATURES = REQUIRED_NUMERIC + REQUIRED_CATEGORICAL


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "model_loaded": model_pipeline is not None,
        "model_artifact": "model_pipeline.joblib"
    }), 200


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Invalid or missing JSON payload."}), 400

        # Check for missing fields
        missing = [f for f in ALL_FEATURES if f not in data or data[f] == ""]
        if missing:
            return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400

        # Validate and convert numeric fields
        record = {}
        for col in REQUIRED_NUMERIC:
            try:
                val = float(data[col])
                if val < 0:
                    return jsonify({"error": f"Field '{col}' cannot be negative."}), 400
                record[col] = val
            except (ValueError, TypeError):
                return jsonify({"error": f"Field '{col}' must be a valid number."}), 400

        # Validate categorical fields
        for col in REQUIRED_CATEGORICAL:
            record[col] = str(data[col]).strip().upper()

        # Run inference through the saved pipeline
        input_df = pd.DataFrame([record])
        pred_class = int(model_pipeline.predict(input_df)[0])
        default_prob = float(model_pipeline.predict_proba(input_df)[0][1])

        if default_prob >= 0.60:
            risk_level = "High Risk"
        elif default_prob >= 0.30:
            risk_level = "Medium Risk"
        else:
            risk_level = "Low Risk"

        return jsonify({
            "prediction": pred_class,
            "prediction_label": "Default" if pred_class == 1 else "Non-Default",
            "default_probability": round(default_prob, 4),
            "confidence": round(default_prob if pred_class == 1 else (1 - default_prob), 4),
            "risk_level": risk_level
        }), 200

    except Exception as e:
        return jsonify({"error": f"Inference failed: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)