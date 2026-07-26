import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

MODEL_PATH = "wastage_model.pkl"
ENCODER_FOOD_PATH = "encoder_food.pkl"
ENCODER_PKG_PATH = "encoder_pkg.pkl"

def train_wastage_model():
    # 1. Load or simulate dataset generation if CSV is absent
    if not os.path.exists("food_wastage_dataset.csv"):
        # Quick fallback generator for demonstration
        data = {
            "food_type": ["Dairy", "Bakery", "Vegetables", "Meat", "Prepared Meals"] * 1000,
            "initial_quantity_kg": [20.0, 40.0, 30.0, 15.0, 25.0] * 1000,
            "storage_temperature_c": [4.0, 22.0, 12.0, 2.0, 8.0] * 1000,
            "humidity_pct": [60.0, 50.0, 80.0, 70.0, 55.0] * 1000,
            "shelf_life_days": [7, 3, 5, 4, 2] * 1000,
            "days_stored": [2, 4, 3, 5, 1] * 1000,
            "package_type": ["Vacuum", "Plastic", "Cardboard", "Vacuum", "Plastic"] * 1000,
            "wastage_status": [0, 1, 0, 1, 0] * 1000
        }
        df = pd.DataFrame(data)
        df.to_csv("food_wastage_dataset.csv", index=False)
    
    df = pd.read_csv("food_wastage_dataset.csv")

    # 2. Encode categorical variables
    le_food = LabelEncoder()
    le_pkg = LabelEncoder()

    df['food_encoded'] = le_food.fit_transform(df['food_type'])
    df['pkg_encoded'] = le_pkg.fit_transform(df['package_type'])

    X = df[['food_encoded', 'initial_quantity_kg', 'storage_temperature_c', 'humidity_pct', 'shelf_life_days', 'days_stored', 'pkg_encoded']]
    y = df['wastage_status']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 3. Train Model
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # 4. Save model and encoders
    joblib.dump(model, MODEL_PATH)
    joblib.dump(le_food, ENCODER_FOOD_PATH)
    joblib.dump(le_pkg, ENCODER_PKG_PATH)
    print("Model trained and saved successfully!")

def predict_spoilage(food_type, quantity, temp, humidity, shelf_life, days_stored, package_type):
    if not os.path.exists(MODEL_PATH):
        train_wastage_model()

    model = joblib.load(MODEL_PATH)
    le_food = joblib.load(ENCODER_FOOD_PATH)
    le_pkg = joblib.load(ENCODER_PKG_PATH)

    # Handle unseen labels gracefully
    f_encoded = le_food.transform([food_type])[0] if food_type in le_food.classes_ else 0
    p_encoded = le_pkg.transform([package_type])[0] if package_type in le_pkg.classes_ else 0

    features = [[f_encoded, quantity, temp, humidity, shelf_life, days_stored, p_encoded]]
    
    prediction = model.predict(features)[0]
    probability = model.predict_proba(features)[0][1] # Probability of wastage

    return {
        "is_wasted": int(prediction),
        "wastage_probability_pct": round(float(probability) * 100, 2),
        "recommendation": "Urgent redistribution recommended!" if probability > 0.5 else "Storage conditions are optimal."
    }

if __name__ == "__main__":
    train_wastage_model()