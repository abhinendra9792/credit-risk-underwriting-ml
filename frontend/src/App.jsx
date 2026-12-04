import { useState, useEffect } from "react";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

const INITIAL_FORM = {
  person_age: 28,
  person_income: 55000,
  person_home_ownership: "RENT",
  person_emp_length: 4,
  loan_intent: "EDUCATION",
  loan_grade: "B",
  loan_amnt: 10000,
  loan_int_rate: 11.5,
  loan_percent_income: 0.18,
  cb_person_default_on_file: "N",
  cb_person_cred_hist_length: 5,
};

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [apiStatus, setApiStatus] = useState("checking");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setApiStatus(data.model_loaded ? "online" : "degraded"))
      .catch(() => setApiStatus("offline"));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };

    // Auto-update loan_percent_income when income or loan amount changes
    if (name === "loan_amnt" || name === "person_income") {
      const inc = parseFloat(updated.person_income);
      const amt = parseFloat(updated.loan_amnt);
      if (inc > 0 && amt >= 0) {
        updated.loan_percent_income = Number((amt / inc).toFixed(2));
      }
    }
    setFormData(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction request failed.");
      }
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not connect to the backend API.");
    } finally {
      setLoading(false);
    }
  };

  const riskClass =
    result?.risk_level === "High Risk"
      ? "risk-high"
      : result?.risk_level === "Medium Risk"
      ? "risk-medium"
      : "risk-low";

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Credit Risk & Loan Default Predictor</h1>
          <p className="subtitle">
            End-to-End Machine Learning Decision Support System (CSE305)
          </p>
        </div>
        <span className={`status-badge status-${apiStatus}`}>
          API: {apiStatus.toUpperCase()}
        </span>
      </header>

      <div className="grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h2>Applicant & Loan Details</h2>

          <div className="form-grid">
            <label>
              Age (years)
              <input type="number" name="person_age" value={formData.person_age} onChange={handleChange} min="18" max="100" required />
            </label>

            <label>
              Annual Income ($)
              <input type="number" name="person_income" value={formData.person_income} onChange={handleChange} min="1" required />
            </label>

            <label>
              Home Ownership
              <select name="person_home_ownership" value={formData.person_home_ownership} onChange={handleChange}>
                <option value="RENT">RENT</option>
                <option value="MORTGAGE">MORTGAGE</option>
                <option value="OWN">OWN</option>
                <option value="OTHER">OTHER</option>
              </select>
            </label>

            <label>
              Employment Length (years)
              <input type="number" step="0.5" name="person_emp_length" value={formData.person_emp_length} onChange={handleChange} min="0" max="60" required />
            </label>

            <label>
              Loan Intent
              <select name="loan_intent" value={formData.loan_intent} onChange={handleChange}>
                <option value="EDUCATION">EDUCATION</option>
                <option value="MEDICAL">MEDICAL</option>
                <option value="VENTURE">VENTURE</option>
                <option value="PERSONAL">PERSONAL</option>
                <option value="DEBTCONSOLIDATION">DEBTCONSOLIDATION</option>
                <option value="HOMEIMPROVEMENT">HOMEIMPROVEMENT</option>
              </select>
            </label>

            <label>
              Loan Grade
              <select name="loan_grade" value={formData.loan_grade} onChange={handleChange}>
                {["A", "B", "C", "D", "E", "F", "G"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>

            <label>
              Loan Amount ($)
              <input type="number" name="loan_amnt" value={formData.loan_amnt} onChange={handleChange} min="100" required />
            </label>

            <label>
              Interest Rate (%)
              <input type="number" step="0.01" name="loan_int_rate" value={formData.loan_int_rate} onChange={handleChange} min="0" max="40" required />
            </label>

            <label>
              Loan Percent of Income
              <input type="number" step="0.01" name="loan_percent_income" value={formData.loan_percent_income} onChange={handleChange} min="0" max="1" required />
            </label>

            <label>
              Prior Default on File
              <select name="cb_person_default_on_file" value={formData.cb_person_default_on_file} onChange={handleChange}>
                <option value="N">No (N)</option>
                <option value="Y">Yes (Y)</option>
              </select>
            </label>

            <label>
              Credit History Length (years)
              <input type="number" name="cb_person_cred_hist_length" value={formData.cb_person_cred_hist_length} onChange={handleChange} min="0" max="50" required />
            </label>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Evaluating Risk..." : "Predict Loan Default Risk"}
          </button>

          {error && <div className="error-box">{error}</div>}
        </form>

        <div className="side-column">
          <div className="card result-card">
            <h2>Prediction Result</h2>
            {!result ? (
              <p className="placeholder">
                Submit the applicant form to run live inference through the saved LightGBM pipeline.
              </p>
            ) : (
              <div className={`result-box ${riskClass}`}>
                <div className="result-label">{result.prediction_label}</div>
                <div className="result-tier">{result.risk_level}</div>
                <div className="metrics">
                  <div>
                    <span>Default Probability</span>
                    <strong>{(result.default_probability * 100).toFixed(2)}%</strong>
                  </div>
                  <div>
                    <span>Model Confidence</span>
                    <strong>{(result.confidence * 100).toFixed(2)}%</strong>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="card info-card">
            <h2>Model Information</h2>
            <ul>
              <li><strong>Algorithm:</strong> Tuned LightGBM Classifier</li>
              <li><strong>Pipeline Artifact:</strong> <code>model_pipeline.joblib</code></li>
              <li><strong>Preprocessing:</strong> Median Imputation, StandardScaler, OneHotEncoder</li>
              <li><strong>Dataset:</strong> Credit Risk Dataset (32k+ records, 11 features)</li>
              <li><strong>Endpoints:</strong> <code>GET /health</code>, <code>POST /predict</code></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}