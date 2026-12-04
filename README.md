# Credit Risk & Loan Default Prediction System (CSE305)

An end-to-end Machine Learning application that predicts consumer loan default risk using a tuned LightGBM pipeline served via a Flask REST API and a React frontend.

## Architecture
`Dataset -> Jupyter Notebook -> Preprocessing + LightGBM Pipeline -> model_pipeline.joblib -> Flask API (/health, /predict) -> React UI`

## Project Structure
- `dataset/` — Credit Risk Dataset (`credit_risk_dataset.csv`)
- `notebooks/final_ml_project.ipynb` — Complete ML workflow (EDA, cleaning, 8+ models, ensembles, tuning, diversity, SHAP, error analysis, export)
- `models/model_pipeline.joblib` — Fitted preprocessing + model pipeline
- `backend/` — Flask REST API (`app.py`, `requirements.txt`)
- `frontend/` — React (Vite) web application

## Local Setup & Execution

### 1. Backend (Flask)
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
python backend/app.py