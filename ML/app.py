from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.machineLearning import router as mlRoute
from routes.foodBank import router as foodBankRoute
from routes.restaurant import router as restaurantRoute
from routes.foodItem import router as foodItemRoute 
from databaseConnection import engine, Base

app = FastAPI(title="NourishNet", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(mlRoute)
app.include_router(foodBankRoute)
app.include_router(restaurantRoute)
app.include_router(foodItemRoute)