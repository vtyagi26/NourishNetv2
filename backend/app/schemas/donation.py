from pydantic import BaseModel

from datetime import datetime



from enum import Enum





class DonationStatus(str, Enum):

    AVAILABLE="AVAILABLE"

    CLAIMED="CLAIMED"

    PICKED_UP="PICKED_UP"

    DELIVERED="DELIVERED"

    CANCELLED="CANCELLED"







# ----------------------
# Create Donation
# ----------------------

class DonationCreate(BaseModel):


    food_name:str


    food_type:str


    quantity:float


    predicted_waste:float = 0


    pickup_address:str


    latitude:float


    longitude:float


    expiry_time:datetime





# ----------------------
# Update Donation
# ----------------------

class DonationUpdate(BaseModel):


    food_name:str


    food_type:str


    quantity:float


    pickup_address:str


    latitude:float


    longitude:float


    expiry_time:datetime





from typing import Optional

# ----------------------
# Response
# ----------------------

class DonationResponse(BaseModel):


    id:int


    restaurant_id:int


    food_name:str


    food_type:Optional[str] = "General"


    quantity:float


    status:DonationStatus


    pickup_address:Optional[str] = None


    latitude:Optional[float] = 0.0


    longitude:Optional[float] = 0.0


    expiry_time:Optional[datetime] = None



    class Config:

        from_attributes=True