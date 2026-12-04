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