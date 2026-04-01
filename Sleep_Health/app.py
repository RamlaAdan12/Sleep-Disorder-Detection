import streamlit as st
import pandas as pd
import joblib
import plotly.express as px

# -----------------------------
# Page Configuration
# -----------------------------
st.set_page_config(
    page_title="Sleep Health Dashboard",
    layout="wide"
)

st.title("Sleep Health Analytics Dashboard")

# -----------------------------
# Load Dataset
# -----------------------------
df = pd.read_csv("C:/Users/Ramla/Downloads/Sleep_health_data.csv")

# -----------------------------
# Load ML Components
# -----------------------------
model = joblib.load("best_sleep_model.pkl")
scaler = joblib.load("scaler.pkl")
encoder = joblib.load("sleep_disorder_encoder.pkl")

# -----------------------------
# Sidebar Navigation
# -----------------------------
st.sidebar.title("Navigation")

page = st.sidebar.radio(
    "Go to",
    ["Overview", "Data Insights", "Prediction"]
)

# =============================
# Overview Page
# =============================
if page == "Overview":

    st.subheader("Dataset Overview")

    col1, col2, col3 = st.columns(3)

    col1.metric("Total Records", len(df))
    col2.metric("Avg Sleep Duration", round(df["Sleep Duration"].mean(),2))
    col3.metric("Avg Stress Level", round(df["Stress Level"].mean(),2))

    st.divider()

    st.subheader("Sleep Disorder Distribution")

    fig = px.pie(
        df,
        names="Sleep Disorder",
        title="Distribution of Sleep Disorders"
    )

    st.plotly_chart(fig, use_container_width=True)

# =============================
# Data Insights Page
# =============================
elif page == "Data Insights":

    st.subheader("Sleep Duration vs Stress Level")

    fig = px.scatter(
        df,
        x="Stress Level",
        y="Sleep Duration",
        color="Sleep Disorder",
        title="Sleep Duration vs Stress Level"
    )

    st.plotly_chart(fig, use_container_width=True)

    st.subheader("Sleep Duration by Disorder")

    fig2 = px.box(
        df,
        x="Sleep Disorder",
        y="Sleep Duration",
        color="Sleep Disorder"
    )

    st.plotly_chart(fig2, use_container_width=True)

    st.subheader("Dataset Preview")
    st.dataframe(df.head(20))

# =============================
# Prediction Page
# =============================
elif page == "Prediction":

    st.subheader("Predict Sleep Disorder")

    col1, col2 = st.columns(2)

    age = col1.slider("Age", 18, 70)
    sleep_duration = col1.slider("Sleep Duration", 3.0, 10.0)
    stress_level = col2.slider("Stress Level", 1, 10)
    daily_steps = col2.slider("Daily Steps", 1000, 20000)

    if st.button("Predict Disorder"):

        sample = pd.DataFrame([{
            "Age": age,
            "Sleep Duration": sleep_duration,
            "Stress Level": stress_level,
            "Daily Steps": daily_steps
        }])

        sample_scaled = scaler.transform(sample)

        pred = model.predict(sample_scaled)

        disorder = encoder.inverse_transform(pred)

        st.success(f"Predicted Sleep Disorder: {disorder[0]}")