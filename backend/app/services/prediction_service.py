from app.ml.predictor import predictor


def predict_waste(data):

    waste = predictor.predict(data)

    meals = int(waste * 2)

    confidence = 0.92

    if waste < 15:

        recommendation = "Minimal surplus expected."

    elif waste < 40:

        recommendation = "Prepare donation listing."

    else:

        recommendation = "High surplus expected. Schedule pickup."

    return {

        "predicted_waste_kg": waste,

        "confidence": confidence,

        "estimated_meals": meals,

        "recommendation": recommendation

    }