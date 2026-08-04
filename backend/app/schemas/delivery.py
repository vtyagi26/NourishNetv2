from pydantic import BaseModel
from datetime import datetime
from enum import Enum
from typing import Optional
from app.schemas.user import UserResponse


class DeliveryStatus(str, Enum):
    ASSIGNED = "ASSIGNED"
    PICKED_UP = "PICKED_UP"
    ON_THE_WAY = "ON_THE_WAY"
    DELIVERED = "DELIVERED"


# ----------------------
# Assign / Create Delivery
# ----------------------
class DeliveryCreate(BaseModel):
    claim_id: Optional[int] = None
    volunteer_id: Optional[int] = None
    destination_address: Optional[str] = None
    dest_lat: Optional[float] = None
    dest_lng: Optional[float] = None


class AssignVolunteerRequest(BaseModel):
    volunteer_id: int
    claim_id: Optional[int] = None
    destination_address: Optional[str] = None
    dest_lat: Optional[float] = None
    dest_lng: Optional[float] = None


# ----------------------
# Location Update
# ----------------------
class LocationUpdate(BaseModel):
    current_lat: float
    current_lng: float
    status: Optional[DeliveryStatus] = None


# ----------------------
# Response
# ----------------------
class DeliveryResponse(BaseModel):
    id: int
    claim_id: int
    volunteer_id: Optional[int] = None
    current_lat: Optional[float] = 0.0
    current_lng: Optional[float] = 0.0
    destination_address: Optional[str] = None
    dest_lat: Optional[float] = 0.0
    dest_lng: Optional[float] = 0.0
    status: DeliveryStatus
    created_at: Optional[datetime] = None
    volunteer: Optional[UserResponse] = None

    class Config:
        from_attributes = True