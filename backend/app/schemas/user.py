from pydantic import BaseModel, EmailStr

from enum import Enum



class UserRole(str, Enum):

    RESTAURANT="RESTAURANT"

    NGO="NGO"

    FOOD_BANK="FOOD_BANK"

    VOLUNTEER="VOLUNTEER"

    ADMIN="ADMIN"





# ----------------------
# Register
# ----------------------

class UserCreate(BaseModel):

    name:str

    email:EmailStr

    password:str

    role:UserRole





# ----------------------
# Login
# ----------------------

class UserLogin(BaseModel):

    email:EmailStr

    password:str





# ----------------------
# Response
# ----------------------

class UserResponse(BaseModel):

    id:int

    name:str

    email:str

    role:UserRole


    class Config:

        from_attributes=True