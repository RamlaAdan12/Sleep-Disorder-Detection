jupy# Sleep Quality and Disorder Detection Using Wearable Data

### **Project Metadata**
* **Author:** Ramla Adan Yare
* **Registration Number:** 23/04873
* **Supervisor:** Rufus Kigera
* **Course:** Bachelor of Science in Data Science (BDS4105)
* **Institution:** Final Year Project 1

---

##  Project Overview
This project presents a machine learning-driven analytical system designed to evaluate sleep quality and detect potential sleep disorders using wearable health data. The system bridges the gap between resource-intensive clinical polysomnography (PSG) and everyday consumer wearable technology by providing a scalable, non-invasive screening tool.
The system classifies sleep health into three categories:

1. **None:** Indicating no sleep disorder (healthy sleep)

2. **Insomnia:** Difficulty falling or staying asleep

3. **Sleep Apnea:** Pauses in breathing or shallow breaths during sleep

## Core Objectives
1.  **Data Exploration:** Comprehensive analysis of demographic, physiological, and lifestyle factors influencing sleep.
2.  **Predictive Modeling:** Developing and comparing machine learning models (**Logistic Regression, Random Forest, and XGBoost**) to classify sleep health risks.
3.  **Interpretability:** Using feature importance and **SHAP analysis** to ensure transparency in medical-related predictions.
4.  **Deployment & Visualization:** A Streamlit dashboard for interactive exploration of sleep health metrics.

## 🛠 Technical Stack
* **Language:** Python 3.9+
* **Frontend/Dashboard:** Streamlit
* **Data Processing:** Pandas, NumPy, SQL
* **Machine Learning & Interpretability:** 
- Predictive Models: Logistic Regression, Random Forest, XGBoost
- Interpretability: SHAP
* **Machine Learning** Scikit-Learn, XGBoost, SHAP
* **Visualization:** Matplotlib, Seaborn, Plotly
* **Imbalanced-learn** SMOTE
* **Joblib** model persistence

##  System Architecture
The system is built with a modular architecture:
* **Data Acquisition:** Integration of the *Sleep Health and Lifestyle Dataset*.
* **Feature Engineering:** Derivation of metrics like Sleep Efficiency, HRV proxy and Activity Regularity Index.
* **Predictive Analytics:** Automated classification pipelines for disorder detection.
* **Interactive UI:** A user-friendly dashboard for health insights.

---

## ⚙️ Installation & Usage

### 1. Prerequisites
Ensure you have Python installed. You can install the required dependencies using:
```bash
pip install streamlit pandas numpy scikit-learn xgboost shap matplotlib seaborn imbalanced-learn joblib plotly