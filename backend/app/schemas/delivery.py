from pydantic import BaseModel
from datetime import datetime
from enum import Enum


class DeliveryStatus(str, Enum):
    ASSIGNED = "ASSIGNED"
    PICKED_UP = "PICKED_UP"
    ON_THE_WAY = "ON_THE_WAY"
    DELIVERED = "DELIVERED"


# ----------------------
# Assign / Create Delivery
# ----------------------
class DeliveryCreate(BaseModel):
    claim_id: int
    volunteer_id: int | None = None  # Made optional so it doesn't fail if assigned later


# ----------------------
# Location Update
# ----------------------
class LocationUpdate(BaseModel):
    current_lat: float
    current_lng: float
    status: DeliveryStatus | None = None


# ----------------------
# Response
# ----------------------
class DeliveryResponse(BaseModel):
    id: int
    claim_id: int
    volunteer_id: int | None = None  # Optional here too, just in case
    current_lat: float
    current_lng: float
    status: DeliveryStatus
    created_at: datetime

    class Config:
        from_attributes = True