from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from frontend

# --- Load Model Safely ---
MODEL_PATH = "anemia_model_5features(1).pkl"

try:
    rf_model = joblib.load(MODEL_PATH)
    model_loaded = True
    print("Model loaded successfully!")
except Exception as e:
    print("MODEL LOAD ERROR:", e)
    model_loaded = False

# --- Predict Route ---
@app.route("/predict", methods=["POST"])
def predict():
    if not model_loaded:
        return jsonify({"error": "Model failed to load"}), 500

    # Parse incoming JSON
    data = request.get_json()
    required_fields = ["Age", "Gender", "Hemoglobin", "RBC", "HCT"]

    # Check for missing fields
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    try:
        # Ensure correct types and reshape for model
        sample = np.array([[
            float(data["Age"]),
            int(data["Gender"]),         # 0 or 1
            float(data["Hemoglobin"]),
            float(data["RBC"]),
            float(data["HCT"])
        ]])

        # Make prediction
        prediction = int(rf_model.predict(sample)[0])
        probability = rf_model.predict_proba(sample)[0].tolist()

        return jsonify({
            "prediction": prediction,
            "probability": probability
        })

    except Exception as e:
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500


# --- Health Check ---
@app.route("/", methods=["GET"])
def index():
    return jsonify({"message": "Anemia Prediction API is running"}), 200


if __name__ == "__main__":
    app.run(debug=True)
