import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
import joblib

# --- 1. Load the Dataset ---
try:
    df = pd.read_csv('synthetic_project_data.csv')
    print("✅ Dataset 'synthetic_project_data.csv' loaded successfully.")
except FileNotFoundError:
    print("❌ Error: 'synthetic_project_data.csv' not found.")
    print("Please make sure the dataset file is in the same directory as this script.")
    exit()

# --- 2. Preprocess the Data ---
df.dropna(subset=['cost over run', 'Delay (mo.)'], inplace=True)

# Define targets and features
# The columns to predict
y_cost = df['cost over run']
y_delay = df['Delay (mo.)']

# The features are EVERYTHING ELSE, including 'Route Description (in km)'
# We create X by dropping the columns we are trying to predict.
X = df.drop(columns=['cost over run', 'Delay (mo.)'])

# Save the column names/order for the API
model_columns = list(X.columns)
print(f"✅ Features being used: {model_columns}")

# Split data for cost model
X_train_cost, X_test_cost, y_train_cost, y_test_cost = train_test_split(X, y_cost, test_size=0.2, random_state=42)

# Split data for delay model
X_train_delay, X_test_delay, y_train_delay, y_test_delay = train_test_split(X, y_delay, test_size=0.2, random_state=42)

# --- 3. Train the Machine Learning Models ---
print("⏳ Training Random Forest model for Cost Overrun...")
cost_model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
cost_model.fit(X_train_cost, y_train_cost)
print("✅ Cost Overrun model training complete.")

print("⏳ Training Gradient Boosting model for Time Delay...")
delay_model = GradientBoostingRegressor(n_estimators=100, random_state=42)
delay_model.fit(X_train_delay, y_train_delay)
print("✅ Time Delay model training complete.")

# (Optional) Evaluate model performance
score_cost = cost_model.score(X_test_cost, y_test_cost)
score_delay = delay_model.score(X_test_delay, y_test_delay)
print(f"📊 Cost Model R^2 score: {score_cost:.4f}")
print(f"📊 Delay Model R^2 score: {score_delay:.4f}")

# --- 4. Save the Models and Columns ---
joblib.dump(cost_model, 'cost_model.joblib')
joblib.dump(delay_model, 'delay_model.joblib')
joblib.dump(model_columns, 'model_columns.joblib')

print("\n✅ Models and column list saved successfully!")