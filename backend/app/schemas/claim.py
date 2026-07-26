from pydantic import BaseModel

from datetime import datetime

from enum import Enum




class ClaimStatus(str, Enum):

    REQUESTED="REQUESTED"

    APPROVED="APPROVED"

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


    created_at:datetime



    class Config:

        from_attributes=True