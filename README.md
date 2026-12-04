<div align="center">

# 💳 Credit Risk & Loan Default Predictor

**End-to-End Machine Learning Underwriting Decision Support System (CSE305)**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://credit-risk-ml-eight.vercel.app)
[![Backend API](https://img.shields.io/badge/API-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://credit-risk-ml-gr2l.onrender.com/health)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://vitejs.dev/)
[![Flask](https://img.shields.io/badge/Flask-Python-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![LightGBM](https://img.shields.io/badge/Model-LightGBM-2563EB?style=for-the-badge)](https://lightgbm.readthedocs.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)

[Live App](https://credit-risk-ml-eight.vercel.app) · [API Health](https://credit-risk-ml-gr2l.onrender.com/health) · [Report Bug](https://github.com/abhinendra9792/credit-risk-ml/issues)

</div>

---

## 📌 Overview

The **Credit Risk & Loan Default Predictor** is a full-stack Machine Learning web application that evaluates loan applicant profiles in real time and estimates the probability of loan default. It pairs a tuned **LightGBM** classification pipeline served via a **Flask REST API** (deployed on Render) with a responsive **React + Vite** underwriting dashboard (deployed on Vercel).

---

## ✨ Key Features

- **Real-Time ML Inference:** Powered by a tuned **LightGBM Classifier** (`model_pipeline.joblib`) trained on 32,000+ credit records across 11 applicant and loan features.
- **Animated SVG Risk Gauge:** Dynamically visualizes default probability (0%–100%) across Low, Moderate, and High risk zones.
- **Underwriting Decision Engine:** Maps raw model probabilities to actionable decisions:
  - **< 20%:** `Low Risk` → **Auto-Approve**
  - **20% – 49.99%:** `Moderate Risk` → **Manual Review**
  - **≥ 50%:** `High Risk` → **Decline / Restructure**
- **Fintech Light & Dark Modes:** One-click theme switcher with tabular numeric formatting (`tabular-nums`).
- **Interactive Controls & Presets:** One-click *Low Risk*, *Borderline*, and *High Risk* demo profiles, interactive range sliders, and auto-calculated `Loan Percent of Income`.
- **Prediction History & PDF Export:** Automatically stores recent evaluations in `localStorage` and supports printable PDF risk summaries.

---

## 🔄 End-to-End Workflow

```mermaid
flowchart LR
    A[Applicant Form<br/>React + Vite UI] -->|GET /health| B[Flask REST API<br/>Render]
    A -->|POST /predict<br/>11 JSON Features| B
    B --> C[Scikit-Learn Pipeline<br/>Median Imputation<br/>StandardScaler + OHE]
    C --> D[Tuned LightGBM<br/>model_pipeline.joblib]
    D -->|Probability & Label| E[Underwriting Engine<br/>Gauge + Decision + History]
    E --> A
---

## 📂 Project Structure

```text
credit-risk-ml/
├── backend/
│   ├── app.py                  # Flask REST API (/health, /predict)
│   ├── model_pipeline.joblib   # Trained Scikit-Learn + LightGBM pipeline
│   └── requirements.txt        # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React dashboard, gauge, presets & history
│   │   ├── App.css             # Fintech Light/Dark theme styles
│   │   └── main.jsx            # React entry point
│   ├── package.json            # Node dependencies & scripts
│   └── vite.config.js          # Vite build configuration
├── LICENSE                     # MIT License
└── README.md                   # Project documentation
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, CSS Custom Properties (Light/Dark Theme) |
| **Backend** | Python, Flask, Flask-CORS, Gunicorn |
| **Machine Learning** | LightGBM, Scikit-Learn, Pandas, NumPy, Joblib |
| **Deployment** | Vercel (Frontend), Render (Backend API) |

---

## ⚙️ Prerequisites

- **Python** 3.10+
- **Node.js** 18+ and **npm**
- **Git**

---

## 🚀 Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/abhinendra9792/credit-risk-ml.git
cd credit-risk-ml
```

### 2. Start the Flask Backend

**Windows (PowerShell):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

The backend API will run at `[http://127.0.0.1:5000](http://127.0.0.1:5000)`.

### 3. Start the React Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

> **Environment Variable:** By default, the frontend falls back to `[http://127.0.0.1:5000](http://127.0.0.1:5000)`. To point it to the live Render backend locally, create `frontend/.env`:
> ```env
> VITE_API_URL=https://credit-risk-ml-gr2l.onrender.com
> ```

---

## 🧪 Testing Commands

### 1. Test Backend Health Endpoint

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "https://credit-risk-ml-gr2l.onrender.com/health" -Method Get
```

**cURL (Bash / Git Bash):**
```bash
curl -X GET https://credit-risk-ml-gr2l.onrender.com/health
```

### 2. Test Live Prediction Endpoint (`POST /predict`)

**PowerShell:**
```powershell
$body = @{
  person_age = 28
  person_income = 55000
  person_home_ownership = "RENT"
  person_emp_length = 4
  loan_intent = "EDUCATION"
  loan_grade = "B"
  loan_amnt = 10000
  loan_int_rate = 11.5
  loan_percent_income = 0.18
  cb_person_default_on_file = "N"
  cb_person_cred_hist_length = 5
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://credit-risk-ml-gr2l.onrender.com/predict" -Method Post -ContentType "application/json" -Body $body
```

**cURL (Bash / Git Bash):**
```bash
curl -X POST https://credit-risk-ml-gr2l.onrender.com/predict \
  -H "Content-Type: application/json" \
  -d '{
    "person_age": 28,
    "person_income": 55000,
    "person_home_ownership": "RENT",
    "person_emp_length": 4,
    "loan_intent": "EDUCATION",
    "loan_grade": "B",
    "loan_amnt": 10000,
    "loan_int_rate": 11.5,
    "loan_percent_income": 0.18,
    "cb_person_default_on_file": "N",
    "cb_person_cred_hist_length": 5
  }'
```

**Expected Response:**
```json
{
  "prediction": 0,
  "label": "Non-Default",
  "default_probability": 0.0345,
  "confidence": 0.9655
}
```

### 3. Test Frontend Production Build
```bash
cd frontend
npm run build
npm run preview
```

---

## ☁️ Deployment

| Service | Platform | Configuration |
| :--- | :--- | :--- |
| **Backend API** | Render | Root Directory: `backend` · Start Command: `gunicorn app:app` |
| **Frontend UI** | Vercel | Root Directory: `frontend` · Env Variable (Config): `VITE_API_URL=[https://credit-risk-ml-gr2l.onrender.com](https://credit-risk-ml-gr2l.onrender.com)` |

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">
  Built by <a href="[https://github.com/abhinendra9792](https://github.com/abhinendra9792)">Abhinendra Singh</a>
</div>