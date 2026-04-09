from pydantic import BaseModel
from typing import Optional

class wastePrediction(BaseModel):
    numberOfGuests: float
    quantityOfFood: float
    typeOfFoodBakedGoods: float
    typeOfFoodDairyProducts: float
    typeOfFoodFruits: float
    typeOfFoodMeat: float
    typeOfFoodVegetables: float
    eventTypeBirthday: float
    eventTypeCorporate: float
    eventTypeSocialGathering: float
    eventTypeWedding: float
    storageConditionsRefrigerated: float
    storageConditionsRoomTemperature: float
    purchaseHistoryOccasional: float
    purchaseHistoryRegular: float
    seasonalityAllSeasons: float
    seasonalitySummer: float
    seasonalityWinter: float
    preparationMethodBuffet: float
    preparationMethodFingerFood: float
    preparationMethodSitDownDinner: float
    geographicalLocationRural: float
    geographicalLocationSubUrban: float
    geographicalLocationUrban: float
    pricingHigh: float
    pricingLow: float
    pricingModerate: float

class foodBankModel(BaseModel):
    id: Optional[int] = None # Optional so creation doesn't fail
    bankName: str
    email: str
    password: str
    pincode: int
    area: str
    restaurantsAccepted: Optional[str] = "none"
    restaurantsPending: Optional[str] = "none"

class restaurantModel(BaseModel):
    id: Optional[int] = None # Optional so creation doesn't fail
    restaurantName: str
    email: str
    password: str
    pincode: int
    area: str
    predictedWaste: float = 0.0
    currentWaste: float = 0.0
    foodBankAccepted: Optional[str] = "none"
    foodBankPending: Optional[str] = "none"
    foodItems: Optional[str] = "none"

class foodItemModel(BaseModel):
    id: Optional[int] = None
    itemName: str
    quantity: int
    expiryDate: str
    price: float
    restaurantId: int
    restaurant: str