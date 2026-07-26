from pydantic import BaseModel


class DashboardResponse(BaseModel):

    total_users:int

    total_donations:int

    available_donations:int

    completed_donations:int

    claims:int

    deliveries:int

    food_saved_kg:float

    estimated_meals:int

    carbon_saved_kg:float