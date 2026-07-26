# 🥗 NourishNet – AI-Powered Food Rescue Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi" />
  <img src="https://img.shields.io/badge/Python-3.9+-3776AB?logo=python" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-336791?logo=postgresql" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

> **NourishNet** is an AI-powered food rescue platform that minimizes food waste by connecting **Restaurants**, **NGOs**, and **Volunteer Drivers** through intelligent logistics, live tracking, and machine learning-powered surplus prediction.

---

# 📖 Overview

Millions of kilograms of edible food are wasted every day while many people struggle with hunger.

**NourishNet** bridges this gap by creating a smart donation ecosystem where:

- 🍽 Restaurants donate surplus food.
- 🤝 NGOs claim available donations.
- 🚗 Volunteers deliver food in real time.
- 🤖 AI predicts future surplus to improve donation planning.

The platform combines **FastAPI**, **React**, **Machine Learning**, and **Live GPS Tracking** into one seamless workflow.

---

# ✨ Features

## 👤 Role-Based Dashboards

Each user has a dedicated dashboard with secure JWT authentication.

### 🍴 Restaurant (Donor)

- Predict food surplus using AI
- Create donation listings
- View donation history
- Track donation status

### ❤️ NGO (Receiver)

- Browse nearby donations
- Claim available food
- Assign volunteers
- Track deliveries live

### 🚗 Volunteer (Driver)

- Accept delivery assignments
- Share live GPS location
- Navigate to pickup & drop points
- Complete deliveries

---

# 🤖 AI Surplus Prediction

NourishNet includes an integrated **Random Forest Machine Learning Model** that predicts surplus food using:

- Customer footfall
- Food prepared
- Ambient temperature

This enables restaurants to estimate excess food **before closing hours**, making donation planning more efficient.

### ML Libraries

- Scikit-Learn
- Pandas
- NumPy
- Joblib

---

# 📍 Live GPS Tracking

Volunteers can share their live location using the **Browser Geolocation API**.

NGOs can monitor deliveries on a live map in real time.

### Benefits

- Real-time delivery tracking
- Improved transparency
- Faster coordination
- Reduced delivery delays

---

# 🔄 Automated Donation Workflow

The platform automates every stage of the donation lifecycle.

```text
Restaurant
      │
      ▼
Predict Surplus
      │
      ▼
Create Donation
      │
      ▼
NGO Claims Donation
      │
      ▼
Assign Volunteer
      │
      ▼
Volunteer Accepts Delivery
      │
      ▼
Live GPS Tracking
      │
      ▼
Food Delivered
      │
      ▼
Donation Completed ✅
```

When a volunteer marks a delivery as **Completed**, the backend automatically:

- Updates Delivery status
- Updates Claim status
- Updates Donation status
- Locks completed transactions

No manual intervention is required.

---

# 🛠 Tech Stack

## Frontend

| Technology | Purpose |
|------------|---------|
| React.js | UI Framework |
| React Router | Routing |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Axios | API Communication |
| Lucide React | Icons |

---

## Backend

| Technology | Purpose |
|------------|---------|
| FastAPI | REST API |
| SQLAlchemy | ORM |
| Pydantic | Validation |
| JWT | Authentication |
| OAuth2 Password Bearer | Secure Login |

---

## Machine Learning

| Technology | Purpose |
|------------|---------|
| Scikit-Learn | Model Training |
| Random Forest | Prediction |
| Pandas | Data Processing |
| NumPy | Numerical Computing |
| Joblib | Model Serialization |

---

## Database

- PostgreSQL (Production)
- SQLite (Development)

---

# 📂 Project Structure

```text
nourish-net/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── ml/
│   │   └── schemas/
│   │
│   ├── requirements.txt
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── assets/
│   │
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

# 🚀 Installation

## Prerequisites

- Node.js (v16+)
- Python (3.9+)
- PostgreSQL *(optional for production)*
- Git

---

# ⚙ Backend Setup

Clone the repository.

```bash
git clone https://github.com/yourusername/nourish-net.git
```

Navigate to the backend.

```bash
cd nourish-net/backend
```

Create a virtual environment.

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

Generate the ML models.

```bash
python app/ml/surplus_prediction_model.py
```

Run the FastAPI server.

```bash
uvicorn main:app --reload --port 8000
```

Backend URL

```
http://localhost:8000
```

Swagger Documentation

```
http://localhost:8000/docs
```

---

# 💻 Frontend Setup

Open another terminal.

```bash
cd nourish-net/frontend
```

Install dependencies.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🔐 Authentication

The platform uses:

- JWT Authentication
- OAuth2 Password Bearer
- Axios Interceptors
- Protected React Routes

Every request automatically includes a JWT token after login.

---

# 📊 System Workflow

```text
Restaurant
    │
    ▼
AI Predicts Surplus
    │
    ▼
Donation Created
    │
    ▼
NGO Claims Donation
    │
    ▼
Volunteer Assigned
    │
    ▼
Volunteer Accepts Delivery
    │
    ▼
Live GPS Tracking
    │
    ▼
Food Delivered
    │
    ▼
Backend Updates:
✓ Delivery
✓ Claim
✓ Donation
```

---

# 🌟 Future Enhancements

### 🔴 WebSockets

Replace HTTP polling with WebSockets for instant live tracking.

---

### 📱 Push Notifications

Notify NGOs immediately when nearby restaurants post donations.

- Email alerts
- SMS alerts
- Mobile notifications

---

### 📈 Analytics Dashboard

Provide monthly reports including:

- 🍽 Meals donated
- 🌍 CO₂ emissions reduced
- 📦 Food rescued
- 📊 AI prediction accuracy
- 📈 Historical trends

---

### 🗺 Smart Route Optimization

Integrate:

- Google Maps API
- Traffic-aware routing
- Multi-stop delivery optimization

---

### ☁ Cloud Deployment

Deploy using:

- Docker
- Nginx
- AWS / Azure / GCP
- GitHub Actions CI/CD

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/awesome-feature
```

3. Commit your changes.

```bash
git commit -m "Add awesome feature"
```

4. Push the branch.

```bash
git push origin feature/awesome-feature
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for details.

---

# 💙 Acknowledgements

Built with ❤️ using:

- React.js
- FastAPI
- SQLAlchemy
- PostgreSQL
- Scikit-Learn
- Tailwind CSS
- Framer Motion
- JWT Authentication

---

# ⭐ Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.

It helps others discover the project and motivates future development.

---

<p align="center">
  <b>🍽️ Reducing Food Waste • Feeding Communities • Powered by AI 🤖</b>
</p>
