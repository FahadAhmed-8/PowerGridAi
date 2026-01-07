PowerGrid AI: Infrastructure Intelligence Platform
PowerGrid AI is an end-to-end Infrastructure Intelligence Platform designed to transform how large-scale power transmission projects are managed. By leveraging Artificial Intelligence, our platform shifts project management from a reactive, problem-solving model to a proactive, data-driven, risk-mitigation discipline.

This repository contains the full source code for the project, including the React frontend, the Python/Flask backend, and all machine learning models and scripts.

Core Features
AI-Powered Predictions: Get instant, accurate forecasts for project cost overruns and time delays.

Real-time Dashboard: A centralized command center to monitor the health and status of your entire project portfolio.

What-If Simulation Engine: Interactively test the impact of decisions on project outcomes before they are made.

Interactive Geospatial Maps: Visualize projects, resources, and regional energy dynamics to aid strategic planning.

Satellite-Based Forecasting: Leverage computer vision to forecast future electricity demand and identify land acquisition risks.

Technology Stack
Our platform is engineered for scalability and performance using a modern, decoupled architecture.

Frontend: React, Vite, TypeScript, Tailwind CSS, Tanstack Query, Recharts, Leaflet.js

Backend & ML: Python, Flask, Scikit-learn, XGBoost, Pandas, NumPy, OpenCV

Geospatial: Folium, GeoPandas, Rasterio

Local Development Setup
To run this project locally, you will need to set up both the frontend and the backend services.

Prerequisites
Node.js and npm (for the frontend)

Python 3.8+ and pip (for the backend)

Installation & Setup
Clone the repository:

git clone [https://github.com/Arkin26/sih.git](https://github.com/Arkin26/sih.git)
cd sih

Setup the Backend (ML Service):

Navigate to the backend directory (e.g., backend):

cd backend

Install the required Python packages:

pip install -r requirements.txt

First-Time Setup Only: Train the machine learning models. This script will generate the .joblib files needed for prediction.

python train_model.py

Setup the Frontend (UI):

Navigate to the frontend directory from the root (e.g., frontend):

cd ../frontend

Install the necessary npm dependencies:

npm install

Running the Application
You will need to run both the backend and frontend servers simultaneously in two separate terminal windows.

Terminal 1: Start the Backend API Server

Make sure you are in the backend directory.

Run the Flask application:

python app.py

The backend API will now be running, typically on http://127.0.0.1:5000.

Terminal 2: Start the Frontend Development Server

Make sure you are in the frontend directory.

Start the React development server:

npm run dev
