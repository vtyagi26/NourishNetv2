import joblib
import numpy as np

from sklearn.ensemble import RandomForestRegressor


X = np.random.randint(
    1,
    300,
    size=(500,5)
)

y = (

    X[:,0]*0.12 +

    X[:,1]*0.4 +

    X[:,2]*4 +

    X[:,3]*7 +

    X[:,4]*0.2 +

    np.random.normal(0,3,500)

)


model = RandomForestRegressor(

    n_estimators=100,

    random_state=42

)

model.fit(X,y)

joblib.dump(

    model,

    "app/ml/model.pkl"

)

print("Model saved.")