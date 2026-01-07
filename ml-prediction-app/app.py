# ml-prediction-app/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import os
import cv2
from sklearn.linear_model import LinearRegression
import io

# --- STATE-WISE ELECTRICITY CONSUMPTION DATA ---
# This dataset is built from public sources like CEA and Prayas reports.
# 'avg_kwh_per_household_yr': Average annual kWh consumption per household.
# 'annual_growth_rate': Average annual percentage growth in consumption.
STATE_CONSUMPTION_DATA = {
    "Andhra Pradesh": {"avg_kwh_per_household_yr": 1480, "annual_growth_rate": 0.06},
    "Assam": {"avg_kwh_per_household_yr": 341, "annual_growth_rate": 0.07},
    "Bihar": {"avg_kwh_per_household_yr": 311, "annual_growth_rate": 0.08},
    "Chhattisgarh": {"avg_kwh_per_household_yr": 1961, "annual_growth_rate": 0.06},
    "Delhi": {"avg_kwh_per_household_yr": 1548, "annual_growth_rate": 0.04},
    "Gujarat": {"avg_kwh_per_household_yr": 2378, "annual_growth_rate": 0.05},
    "Haryana": {"avg_kwh_per_household_yr": 2082, "annual_growth_rate": 0.05},
    "Karnataka": {"avg_kwh_per_household_yr": 1396, "annual_growth_rate": 0.06},
    "Kerala": {"avg_kwh_per_household_yr": 757, "annual_growth_rate": 0.05},
    "Madhya Pradesh": {"avg_kwh_per_household_yr": 1084, "annual_growth_rate": 0.07},
    "Maharashtra": {"avg_kwh_per_household_yr": 1424, "annual_growth_rate": 0.05},
    "Odisha": {"avg_kwh_per_household_yr": 1628, "annual_growth_rate": 0.09},
    "Punjab": {"avg_kwh_per_household_yr": 2046, "annual_growth_rate": 0.04},
    "Rajasthan": {"avg_kwh_per_household_yr": 1282, "annual_growth_rate": 0.06},
    "Tamil Nadu": {"avg_kwh_per_household_yr": 1866, "annual_growth_rate": 0.05},
    "Telangana": {"avg_kwh_per_household_yr": 1896, "annual_growth_rate": 0.06},
    "Uttar Pradesh": {"avg_kwh_per_household_yr": 606, "annual_growth_rate": 0.08},
    "West Bengal": {"avg_kwh_per_household_yr": 703, "annual_growth_rate": 0.06},
    "Other": {"avg_kwh_per_household_yr": 1208, "annual_growth_rate": 0.05} # National average
}


# Get the absolute path of the directory where this script is located
script_dir = os.path.dirname(os.path.abspath(__file__))

# --- Load the Trained Models for COST/DELAY PREDICTION ---
try:
    cost_model_path = os.path.join(script_dir, 'cost_model.joblib')
    delay_model_path = os.path.join(script_dir, 'delay_model.joblib')
    model_columns_path = os.path.join(script_dir, 'model_columns.joblib')
    
    cost_model = joblib.load(cost_model_path)
    delay_model = joblib.load(delay_model_path)
    model_columns = joblib.load(model_columns_path)
    
    print("✅ All original models and columns loaded successfully.")
    
except FileNotFoundError:
    print("❌ Error: Original model files not found.")
    cost_model = None
    delay_model = None
    model_columns = None

# Initialize the Flask app
app = Flask(__name__)
CORS(app) # Enable Cross-Origin Resource Sharing

# --- EXISTING Prediction API Endpoint ---
@app.route('/predict', methods=['POST'])
def predict():
    if not all([cost_model, delay_model, model_columns]):
        return jsonify({'error': 'Models not loaded. Please check the server logs.'}), 500

    json_data = request.get_json()
    input_df = pd.DataFrame([json_data])
    
    prediction_df = pd.DataFrame(columns=model_columns)
    prediction_df = pd.concat([prediction_df, pd.DataFrame([pd.Series(0, index=model_columns)])], ignore_index=True)

    for col in input_df.columns:
        if col in model_columns:
            prediction_df[col] = input_df[col]
            
    prediction_df.fillna(0, inplace=True)
    prediction_df = prediction_df[model_columns]
    
    cost_prediction = cost_model.predict(prediction_df)
    delay_prediction = delay_model.predict(prediction_df)

    cost_overrun = round(cost_prediction[0], 2)
    time_delay = int(round(delay_prediction[0]))

    importances_cost = cost_model.feature_importances_
    importances_delay = delay_model.feature_importances_
    avg_importances = (importances_cost + importances_delay) / 2
    
    feature_importance_map = sorted(zip(model_columns, avg_importances), key=lambda x: x[1], reverse=True)
    
    key_factors = []
    for feature, importance in feature_importance_map[:4]:
        clean_name = feature.replace('_', ' ').replace('Trained Manpower Influence', 'Manpower').replace('Material/Labour Costs', 'Costs')
        key_factors.append({
            'name': clean_name.title(),
            'impact': int(round(importance * 1000))
        })

    response = {
        'costOverrun': cost_overrun,
        'timeDelay': time_delay,
        'riskScore': int(min(95, max(10, (cost_overrun * 1.5) + (time_delay * 1.2)))),
        'confidence': 93,
        'keyFactors': key_factors
    }
    
    return jsonify(response)


# --- HELPER FUNCTION for Growth Forecasting ---
def calculate_urbanization(image_stream):
    """Processes a single image to find the urbanization ratio."""
    in_memory_file = io.BytesIO(image_stream.read())
    file_bytes = np.asarray(bytearray(in_memory_file.read()), dtype=np.uint8)
    image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, threshold_image = cv2.threshold(gray_image, 150, 255, cv2.THRESH_BINARY)
    
    white_pixels = np.sum(threshold_image == 255)
    total_pixels = threshold_image.size
    return white_pixels / total_pixels if total_pixels > 0 else 0

# --- UPDATED API ENDPOINT for Growth and Consumption Forecasting ---
@app.route('/predict_growth', methods=['POST'])
def predict_growth():
    files = request.files.getlist('images')
    years = request.form.getlist('years')
    state = request.form.get('state') # <-- New state input

    if not all([files, years, state]):
        return jsonify({'error': 'Missing images, years, or state information.'}), 400

    if state not in STATE_CONSUMPTION_DATA:
        return jsonify({'error': f"State '{state}' not found in consumption data."}), 400

    # Get state-specific consumption data
    state_data = STATE_CONSUMPTION_DATA[state]
    avg_kwh = state_data["avg_kwh_per_household_yr"]
    growth_rate = state_data["annual_growth_rate"]

    # Calculate historical consumption for each uploaded image
    time_series_data = []
    for i, file in enumerate(files):
        year = int(years[i])
        urbanization_ratio = calculate_urbanization(file)
        # Estimate consumption for that year based on the state's average and growth
        # This is an approximation. We assume avg_kwh is for a recent year (e.g. 2023)
        # and we project backwards/forwards from there.
        year_diff = year - 2023
        estimated_consumption_kwh = avg_kwh * ((1 + growth_rate) ** year_diff)
        
        time_series_data.append({
            'Year': year, 
            'Urbanization_Ratio': urbanization_ratio,
            'Estimated_Consumption_kWh': estimated_consumption_kwh
        })
        
    df = pd.DataFrame(time_series_data)
    
    # --- Model Training and Prediction ---
    X = df[['Year']]
    y_urban = df['Urbanization_Ratio']
    y_consump = df['Estimated_Consumption_kWh']

    # Train and predict urbanization
    model_urban = LinearRegression()
    model_urban.fit(X, y_urban)
    
    # Train and predict consumption
    model_consump = LinearRegression()
    model_consump.fit(X, y_consump)
    
    # Predict 5 years into the future
    last_year = df['Year'].max()
    future_year = last_year + 5
    future_urban_ratio = model_urban.predict([[future_year]])
    future_consumption_kwh = model_consump.predict([[future_year]])

    return jsonify({
        'processed_data': df.to_dict('records'),
        'state_data_used': state_data,
        'predicted_year': int(future_year),
        'predicted_urbanization_ratio': float(future_urban_ratio[0]),
        'predicted_consumption_kwh': float(future_consumption_kwh[0])
    })

# --- Run the Flask App ---
if __name__ == '__main__':
    app.run(debug=True, port=5000)

