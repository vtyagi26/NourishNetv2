from pydantic import BaseModel

from datetime import datetime

from enum import Enum

from typing import Optional

from app.schemas.donation import DonationResponse

from app.schemas.delivery import DeliveryResponse




class ClaimStatus(str, Enum):

    REQUESTED="REQUESTED"

    APPROVED="APPROVED"

    PENDING="PENDING"

    COMPLETED="COMPLETED"

    CANCELLED="CANCELLED"






# ----------------------
# Create Claim
# ----------------------

class ClaimCreate(BaseModel):

    donation_id:int





# ----------------------
# Response
# ----------------------

class ClaimResponse(BaseModel):


    id:int


    donation_id:int


    ngo_id:int


    status:ClaimStatus


    created_at:Optional[datetime] = None


    donation: Optional[DonationResponse] = None


    delivery: Optional[DeliveryResponse] = None



    class Config:

        from_attributes=True