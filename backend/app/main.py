from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


# Routers
from app.routers import auth
from app.routers import users
from app.routers import donations
from app.routers import claims
from app.routers import deliveries
from app.routers import dashboard
from app.routers import notifications
from app.routers import prediction


# Websocket
from app.websocket.tracking import router as websocket_router


# Database
from app.database.database import engine
from app.models.base import Base


# Import models so SQLAlchemy knows them
from app.models.user import User
from app.models.donation import Donation
from app.models.claim import Claim
from app.models.delivery import Delivery
from app.models.notification import Notification



# Create Database Tables

Base.metadata.create_all(
    bind=engine
)



app = FastAPI(

    title="NourishNet API",

    description="Food Rescue and Donation Platform",

    version="1.0.0"

)



# CORS

app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)



@app.on_event("startup")
def startup():

    print("🚀 NourishNet Backend Started")




@app.get("/")
def root():

    return {

        "message":"NourishNet Backend Running 🚀",

        "status":"healthy"

    }




@app.get("/health")
def health():

    return {

        "status":"ok"

    }




# REST APIs

app.include_router(
    auth.router
)


app.include_router(
    users.router
)


app.include_router(
    donations.router
)


app.include_router(
    claims.router
)


app.include_router(
    deliveries.router
)


app.include_router(
    dashboard.router
)


app.include_router(
    notifications.router
)


app.include_router(
    prediction.router
)




# Websocket

app.include_router(
    websocket_router
)