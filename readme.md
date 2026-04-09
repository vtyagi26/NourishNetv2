# 🥗 NourishNet — Smart Food Waste Management System

NourishNet is a full-stack web application designed to bridge the gap between **food surplus** and **food insecurity**. By leveraging **Machine Learning**, it predicts food wastage for restaurants and enables real-time redistribution to **Food Banks and NGOs**.

---

## 🌍 Problem Statement

Every day, large amounts of food are wasted while millions struggle with hunger. NourishNet solves this by:

- Predicting food waste before it happens  
- Redirecting surplus food efficiently  
- Reducing environmental impact  

---

## 🚀 Key Features

### 🤖 AI Wastage Prediction
- Uses a Linear Regression model to estimate food waste
- Inputs include:
  - Number of guests
  - Food type
  - Event size
- Outputs predicted waste (in kg)

---

### 🧑‍🍳 Dual Portal System
- **Restaurant Dashboard**
  - Predict waste
  - List surplus food

- **Food Bank Dashboard**
  - Browse available food
  - Claim donations in real-time

---

### 📍 Location-Based Search
- Powered by Geoapify API
- Enables:
  - Address autocomplete
  - Accurate geolocation
  - Nearby food discovery

---

### 📊 Real-Time Tracking
- Compare predicted waste vs actual donations
- Helps optimize redistribution efficiency

---

### 🌱 Environmental Impact Tracking
- Estimates CO₂ emissions prevented
- Encourages sustainable practices

---

## 🛠️ Tech Stack

### Backend
- FastAPI — High-performance API framework  
- SQLAlchemy — ORM for database operations  
- SQLite — Lightweight database  
- Scikit-learn — Machine Learning model  
- Pydantic — Data validation  

---

### Frontend
- React (Vite) — Modern frontend framework  
- React Router — Routing  
- Axios — API communication  
- Geoapify — Geolocation services  

---

## 🤖 Machine Learning Model

The system uses a Linear Regression model:

y = w0 + w1x1 + w2x2 + ... + wnxn

Where:
- y = predicted food waste  
- xi = input features (guests, food type, etc.)  
- wi = learned weights  

---

## 📂 Project Structure

NourishNet/
├── ML/                     # Backend & ML Logic
│   ├── routes/             # API Endpoints
│   ├── app.py              # FastAPI Entry Point
│   ├── databaseSchema.py   # SQLAlchemy Models
│   ├── datamodel.py        # Pydantic Schemas
│   └── model.pkl           # Trained ML Model
│
├── frontend/               # React Application
│   ├── src/
│   │   ├── pages/          # UI Pages
│   │   └── services/       # API Integration
│   └── vite.config.js
│
└── README.md

---

## ⚙️ Installation & Setup

### 1. Backend Setup

cd ML

python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install fastapi uvicorn sqlalchemy scikit-learn pandas

uvicorn app:app --reload

---

### 2. Frontend Setup

cd frontend

npm install --legacy-peer-deps

Create a `.env` file:

VITE_GEOAPIFY_API_KEY=your_api_key_here

Run the frontend:

npm run dev

---

## 🔌 API Overview

| Endpoint       | Method | Description                     |
|---------------|--------|---------------------------------|
| /predict      | POST   | Predict food wastage           |
| /restaurant   | GET/POST | Manage restaurant listings   |
| /foodbank     | GET/POST | View and claim donations     |

---

## 🌱 Impact

- Reduces food waste  
- Connects donors with NGOs  
- Lowers landfill emissions  
- Promotes sustainability  

---

## 🤝 Contributing

1. Fork the repository  
2. Create a branch  
   git checkout -b feature/YourFeature  
3. Commit changes  
   git commit -m "Add YourFeature"  
4. Push  
   git push origin feature/YourFeature  
5. Open a Pull Request  

---

## 📜 License

Distributed under the MIT License. See LICENSE for more information.

---

## 💡 Future Improvements

- Advanced ML models (Random Forest, XGBoost)  
- Mobile app integration  
- Notification system  
- Logistics optimization  

---

## 🙌 Acknowledgements

- Open-source ML and web frameworks  
- Geoapify for geolocation services  
- Contributors and community  
