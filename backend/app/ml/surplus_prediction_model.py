import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib
import os

MODEL_PATH = "surplus_model.pkl"
ENCODER_PATH = "encoder_day.pkl"

def train_surplus_model():
    # 1. Generate fallback dataset if CSV is missing
    if not os.path.exists("daily_restaurant_wastage.csv"):
        np.random.seed(42)
        days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        data = {
            "day_of_week": np.random.choice(days, 5000),
            "total_customers": np.random.randint(80, 350, 5000),
            "food_prepared_kg": np.random.uniform(70, 250, 5000),
            "average_temperature_c": np.random.uniform(15, 38, 5000),
            "special_event": np.random.choice([0, 1], 5000, p=[0.8, 0.2]),
            "historical_avg_wastage_kg": np.random.uniform(5, 20, 5000),
        }
        df = pd.DataFrame(data)
        # Target formula logic with noise
        df["surplus_food_kg"] = (
            df["food_prepared_kg"] * 0.15 
            - df["total_customers"] * 0.03 
            + df["special_event"] * 4.5 
            + np.random.normal(0, 2, 5000)
        ).clip(lower=1.0)
        
        df.to_csv("daily_restaurant_wastage.csv", index=False)

    df = pd.read_csv("daily_restaurant_wastage.csv")

    # 2. Encode categorical column (day_of_week)
    le_day = LabelEncoder()
    df["day_encoded"] = le_day.fit_transform(df["day_of_week"])

    X = df[["day_encoded", "total_customers", "food_prepared_kg", "average_temperature_c", "special_event", "historical_avg_wastage_kg"]]
    y = df["surplus_food_kg"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 3. Train Regressor Model
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # 4. Save artifacts
    joblib.dump(model, MODEL_PATH)
    joblib.dump(le_day, ENCODER_PATH)
    print("Surplus prediction model trained successfully!")

def predict_surplus(day_of_week, total_customers, food_prepared_kg, average_temperature_c, special_event, historical_avg_wastage_kg):
    if not os.path.exists(MODEL_PATH):
        train_surplus_model()

    model = joblib.load(MODEL_PATH)
    le_day = joblib.load(ENCODER_PATH)

    day_encoded = le_day.transform([day_of_week])[0] if day_of_week in le_day.classes_ else 0

    features = [[day_encoded, total_customers, food_prepared_kg, average_temperature_c, special_event, historical_avg_wastage_kg]]
    
    predicted_kg = model.predict(features)[0]

    return {
        "predicted_surplus_kg": round(float(predicted_kg), 2),
        "recommendation": f"Estimated {round(float(predicted_kg), 2)} kg of excess consumable food expected today. Ready for immediate NGO allocation."
    }

if __name__ == "__main__":
    train_surplus_model()