import { useState, useEffect } from "react";
import "./App.css";

const API_BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:5000").replace(/\/$/, "");

const PRESETS = {
  low: {
    label: "Low Risk Profile",
    person_age: 32,
    person_income: 85000,
    person_home_ownership: "MORTGAGE",
    person_emp_length: 7,
    loan_intent: "EDUCATION",
    loan_grade: "A",
    loan_amnt: 10000,
    loan_int_rate: 8.5,
    loan_percent_income: 0.12,
    cb_person_default_on_file: "N",
    cb_person_cred_hist_length: 9,
  },
  medium: {
    label: "Borderline Profile",
    person_age: 26,
    person_income: 42000,
    person_home_ownership: "RENT",
    person_emp_length: 2,
    loan_intent: "DEBTCONSOLIDATION",
    loan_grade: "C",
    loan_amnt: 12000,
    loan_int_rate: 13.8,
    loan_percent_income: 0.29,
    cb_person_default_on_file: "N",
    cb_person_cred_hist_length: 4,
  },
  high: {
    label: "High Risk Profile",
    person_age: 22,
    person_income: 24000,
    person_home_ownership: "RENT",
    person_emp_length: 1,
    loan_intent: "PERSONAL",
    loan_grade: "E",
    loan_amnt: 11500,
    loan_int_rate: 18.5,
    loan_percent_income: 0.48,
    cb_person_default_on_file: "Y",
    cb_person_cred_hist_length: 2,
  },
};

function getUnderwritingDecision(probPct) {
  if (probPct < 20) {
    return {
      tier: "Low Risk",
      action: "Auto-Approve",
      color: "low",
      note: "Applicant meets standard creditworthiness criteria for automated approval.",
    };
  }
  if (probPct < 50) {
    return {
      tier: "Moderate Risk",
      action: "Manual Review",
      color: "medium",
      note: "Recommend income verification, lower loan amount, or co-signer.",
    };
  }
  return {
    tier: "High Risk",
    action: "Decline / Restructure",
    color: "high",
    note: "Elevated default probability. High debt-to-income or adverse credit indicators.",
  };
}

function RiskGauge({ probability }) {
  const clamped = Math.max(0, Math.min(100, probability));
  const angle = -90 + (clamped / 100) * 180;
  const color = clamped < 20 ? "#10b981" : clamped < 50 ? "#f59e0b" : "#ef4444";

  return (
    <div className="gauge-wrapper">
      <svg viewBox="0 0 200 115" className="gauge-svg">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="var(--border)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="251.2"
          strokeDashoffset={251.2 - (clamped / 100) * 251.2}
          style={{ transition: "stroke-dashoffset 0.6s ease, stroke 0.4s ease" }}
        />
        <g transform={`translate(100, 100) rotate(${angle})`} style={{ transition: "transform 0.6s ease" }}>
          <line x1="0" y1="0" x2="0" y2="-62" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="0" r="6" fill="var(--text-primary)" />
        </g>
      </svg>
      <div className="gauge-value" style={{ color }}>
        {clamped.toFixed(2)}%
      </div>
      <div className="gauge-label">Default Probability</div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const [apiOnline, setApiOnline] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("credit_risk_history") || "[]");
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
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
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => res.ok && setApiOnline(true))
      .catch(() => setApiOnline(false));
  }, []);

  const updateField = (name, value) => {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "loan_amnt" || name === "person_income") {
        const income = Number(next.person_income) || 1;
        const amount = Number(next.loan_amnt) || 0;
        next.loan_percent_income = Number((amount / income).toFixed(2));
      }
      return next;
    });
  };

  const applyPreset = (key) => {
    const { label, ...values } = PRESETS[key];
    setForm(values);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        person_age: Number(form.person_age),
        person_income: Number(form.person_income),
        person_emp_length: Number(form.person_emp_length),
        loan_amnt: Number(form.loan_amnt),
        loan_int_rate: Number(form.loan_int_rate),
        loan_percent_income: Number(form.loan_percent_income),
        cb_person_cred_hist_length: Number(form.cb_person_cred_hist_length),
      };

      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Prediction request failed");

      const rawProb = data.default_probability ?? data.probability ?? 0;
      const probPct = rawProb <= 1 ? rawProb * 100 : rawProb;
      const confidencePct = data.confidence
        ? data.confidence <= 1
          ? data.confidence * 100
          : data.confidence
        : Math.max(probPct, 100 - probPct);

      const decision = getUnderwritingDecision(probPct);
      const entry = {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        income: payload.person_income,
        amount: payload.loan_amnt,
        grade: payload.loan_grade,
        probPct,
        confidencePct,
        prediction: data.prediction === 1 || data.label === "Default" ? "Default" : "Non-Default",
        decision,
      };

      setResult(entry);
      const updatedHistory = [entry, ...history].slice(0, 8);
      setHistory(updatedHistory);
      localStorage.setItem("credit_risk_history", JSON.stringify(updatedHistory));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("credit_risk_history");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Credit Risk & Loan Default Predictor</h1>
          <p className="subtitle">End-to-End ML Underwriting Decision Support System (CSE305)</p>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="theme-btn"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
          <span className={`status-pill ${apiOnline ? "online" : "offline"}`}>
            <span className="dot" />
            {apiOnline ? "API: ONLINE" : "API: OFFLINE"}
          </span>
        </div>
      </header>

      <div className="preset-bar">
        <span className="preset-label">Quick Demo Presets:</span>
        <button type="button" className="preset-btn low" onClick={() => applyPreset("low")}>
          Low Risk
        </button>
        <button type="button" className="preset-btn medium" onClick={() => applyPreset("medium")}>
          Borderline
        </button>
        <button type="button" className="preset-btn high" onClick={() => applyPreset("high")}>
          High Risk
        </button>
      </div>

      <main className="main-grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <section className="form-section">
            <h2>1. Applicant Profile</h2>
            <div className="field-grid">
              <label>
                <span>Age (years)</span>
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={form.person_age}
                  onChange={(e) => updateField("person_age", e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Annual Income (${Number(form.person_income).toLocaleString()})</span>
                <input
                  type="range"
                  min="10000"
                  max="200000"
                  step="1000"
                  value={form.person_income}
                  onChange={(e) => updateField("person_income", e.target.value)}
                />
                <input
                  type="number"
                  min="1000"
                  value={form.person_income}
                  onChange={(e) => updateField("person_income", e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Home Ownership</span>
                <select
                  value={form.person_home_ownership}
                  onChange={(e) => updateField("person_home_ownership", e.target.value)}
                >
                  <option value="RENT">RENT</option>
                  <option value="OWN">OWN</option>
                  <option value="MORTGAGE">MORTGAGE</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </label>
              <label>
                <span>Employment Length (years)</span>
                <input
                  type="number"
                  min="0"
                  max="60"
                  step="0.5"
                  value={form.person_emp_length}
                  onChange={(e) => updateField("person_emp_length", e.target.value)}
                  required
                />
              </label>
            </div>
          </section>

          <section className="form-section">
            <h2>2. Loan Terms</h2>
            <div className="field-grid">
              <label>
                <span>Loan Amount (${Number(form.loan_amnt).toLocaleString()})</span>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={form.loan_amnt}
                  onChange={(e) => updateField("loan_amnt", e.target.value)}
                />
                <input
                  type="number"
                  min="500"
                  value={form.loan_amnt}
                  onChange={(e) => updateField("loan_amnt", e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Interest Rate ({form.loan_int_rate}%)</span>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="0.1"
                  value={form.loan_int_rate}
                  onChange={(e) => updateField("loan_int_rate", e.target.value)}
                />
                <input
                  type="number"
                  step="0.1"
                  value={form.loan_int_rate}
                  onChange={(e) => updateField("loan_int_rate", e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Loan Intent</span>
                <select
                  value={form.loan_intent}
                  onChange={(e) => updateField("loan_intent", e.target.value)}
                >
                  <option value="EDUCATION">EDUCATION</option>
                  <option value="MEDICAL">MEDICAL</option>
                  <option value="VENTURE">VENTURE</option>
                  <option value="PERSONAL">PERSONAL</option>
                  <option value="DEBTCONSOLIDATION">DEBTCONSOLIDATION</option>
                  <option value="HOMEIMPROVEMENT">HOMEIMPROVEMENT</option>
                </select>
              </label>
              <label>
                <span>Loan Grade</span>
                <select
                  value={form.loan_grade}
                  onChange={(e) => updateField("loan_grade", e.target.value)}
                >
                  {["A", "B", "C", "D", "E", "F", "G"].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="form-section">
            <h2>3. Credit History & Ratios</h2>
            <div className="field-grid">
              <label>
                <span>Loan Percent of Income (Auto)</span>
                <input
                  type="number"
                  step="0.01"
                  value={form.loan_percent_income}
                  onChange={(e) => updateField("loan_percent_income", e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Prior Default on File</span>
                <select
                  value={form.cb_person_default_on_file}
                  onChange={(e) => updateField("cb_person_default_on_file", e.target.value)}
                >
                  <option value="N">No (N)</option>
                  <option value="Y">Yes (Y)</option>
                </select>
              </label>
              <label>
                <span>Credit History Length (years)</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={form.cb_person_cred_hist_length}
                  onChange={(e) => updateField("cb_person_cred_hist_length", e.target.value)}
                  required
                />
              </label>
            </div>
          </section>

          {error && <div className="error-box">{error}</div>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Running LightGBM Inference..." : "Predict Loan Default Risk"}
          </button>
        </form>

        <div className="side-column">
          <div className="card result-card">
            <h2>Prediction & Underwriting Decision</h2>
            {result ? (
              <>
                <RiskGauge probability={result.probPct} />
                <div className={`decision-banner ${result.decision.color}`}>
                  <div className="decision-top">
                    <span className="decision-title">{result.prediction}</span>
                    <span className="decision-badge">{result.decision.action}</span>
                  </div>
                  <p className="decision-note">{result.decision.note}</p>
                </div>
                <div className="metrics-row">
                  <div className="metric-box">
                    <span>Risk Tier</span>
                    <strong>{result.decision.tier}</strong>
                  </div>
                  <div className="metric-box">
                    <span>Model Confidence</span>
                    <strong>{result.confidencePct.toFixed(2)}%</strong>
                  </div>
                </div>
                <button type="button" className="print-btn" onClick={() => window.print()}>
                  Print / Save PDF Summary
                </button>
              </>
            ) : (
              <div className="empty-state">
                Select a preset or adjust the applicant details, then click{" "}
                <strong>Predict Loan Default Risk</strong> to run live inference.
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
      </main>

      {history.length > 0 && (
        <section className="card history-card">
          <div className="history-header">
            <h2>Recent Predictions</h2>
            <button type="button" className="clear-btn" onClick={clearHistory}>
              Clear History
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Income</th>
                  <th>Loan Amount</th>
                  <th>Grade</th>
                  <th>Default Prob.</th>
                  <th>Decision</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.timestamp}</td>
                    <td>${item.income.toLocaleString()}</td>
                    <td>${item.amount.toLocaleString()}</td>
                    <td>{item.grade}</td>
                    <td>{item.probPct.toFixed(2)}%</td>
                    <td>
                      <span className={`table-badge ${item.decision.color}`}>
                        {item.decision.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}