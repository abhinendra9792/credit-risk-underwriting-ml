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