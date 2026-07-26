from pydantic import BaseModel





class PredictionRequest(BaseModel):


    guests_expected:int


    menu_items_count:int


    is_weekend:int


    has_event:int


    temp_celsius:float







class PredictionResponse(BaseModel):


    predicted_waste_kg:float


    confidence:float


    estimated_meals:int


    recommendation:str