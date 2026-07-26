import os
import joblib
import numpy as np


BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)


MODEL_PATH = os.path.join(
    BASE_DIR,
    "model.pkl"
)



class WastePredictor:


    def __init__(self):

        self.model = None


        if os.path.exists(MODEL_PATH):

            self.model = joblib.load(
                MODEL_PATH
            )



    def predict(self,data):

        values = np.array([

            [

                data.guests_expected,

                data.menu_items_count,

                data.is_weekend,

                data.has_event,

                data.temp_celsius

            ]

        ])



        if self.model is None:


            predicted = (

                data.guests_expected * 0.12 +

                data.menu_items_count * 0.35 +

                data.has_event * 8 +

                data.is_weekend * 5 +

                data.temp_celsius * 0.18

            )


            return round(
                predicted,
                2
            )



        prediction = self.model.predict(
            values
        )


        return round(
            float(prediction[0]),
            2
        )



predictor = WastePredictor()