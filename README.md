<div align="center">

# 🩺 NexusCare: Intelligent Care Coordination

**AI-Powered Healthcare Administrative Workflow & Human-in-the-Loop Review System**

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://nexus-care-blond.vercel.app)
[![API](https://img.shields.io/badge/API-RENDER-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://nexuscare-z3z8.onrender.com/docs)
[![Frontend](https://img.shields.io/badge/REACT-VITE-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Backend](https://img.shields.io/badge/FASTAPI-PYTHON-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Database](https://img.shields.io/badge/POSTGRESQL-NEON-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)
[![AI](https://img.shields.io/badge/AI-GOOGLE%20GEMINI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/LICENSE-MIT-10B981?style=for-the-badge)](LICENSE)

[Live App](https://nexus-care-blond.vercel.app) · [API Docs](https://nexuscare-z3z8.onrender.com/docs) · [Report Bug](https://github.com/abhinendra9792/NexusCare/issues)

</div>

---

## 📌 Overview

**NexusCare** turns unstructured healthcare **administrative** information (patient notes, voice input, PDFs, and service inquiries) into structured records that a staff member reviews and approves.

> **Disclaimer:** Academic prototype for a Generative AI course. Use fictional data only. NexusCare is **not** a clinical decision system—it does not diagnose, prescribe, triage medical urgency, or book real appointments. Every AI output remains a draft until reviewed and approved by staff.

---

## ✨ Key Features

- **Real-Time ML Inference:** Powered by a tuned **LightGBM Classifier** (`model_pipeline.joblib`) trained on 32,000+ credit records across 11 applicant and loan features.
- **Animated SVG Risk Gauge:** Dynamically visualizes default probability (0%–100%) across Low, Moderate, and High risk zones.
- **Underwriting Decision Engine:** Maps raw probabilities to actionable banking decisions:
  - **Under 20% (Low Risk):** Auto-Approve
  - **20% – 49.99% (Moderate Risk):** Manual Review
  - **50% and above (High Risk):** Decline / Restructure
- **Fintech Light & Dark Modes:** One-click theme switcher with aligned tabular numbers for currency and percentages.
- **Interactive Controls & Presets:** One-click *Low Risk*, *Borderline*, and *High Risk* demo profiles, interactive range sliders, and auto-calculated Loan Percent of Income.
- **Prediction History & PDF Export:** Automatically saves recent evaluations in browser `localStorage` and supports printable PDF risk summaries.

## 📸 Screenshots

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Light Mode](screenshots/light-mode.png) | ![Dark Mode](screenshots/dark-mode.png) |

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
