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



from sqlalchemy import text

# Create Database Tables
try:
    Base.metadata.create_all(bind=engine)
    with engine.connect() as conn:
        conn.execute(text("""
            ALTER TABLE deliveries ADD COLUMN IF NOT EXISTS destination_address VARCHAR;
            ALTER TABLE deliveries ADD COLUMN IF NOT EXISTS dest_lat FLOAT;
            ALTER TABLE deliveries ADD COLUMN IF NOT EXISTS dest_lng FLOAT;
        """))
        conn.commit()
        print("✅ Database migration complete: deliveries columns verified.")
except Exception as e:
    print(f"⚠️ Database init note: {e}")


app = FastAPI(
    title="NourishNet API",
    description="Food Rescue and Donation Platform",
    version="1.0.0"
)

from fastapi import Request
from fastapi.responses import JSONResponse
import os

frontend_url = os.getenv("FRONTEND_URL", "")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://nourish-netv2.vercel.app"
]
if frontend_url:
    origins.append(frontend_url)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"]
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    print(f"🔥 UNHANDLED SERVER EXCEPTION on {request.url}: {exc}")
    import traceback
    traceback.print_exc()
    origin = request.headers.get("origin") or "*"
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
        headers={
            "Access-Control-Allow-Origin": origin,
            "Access-Control-Allow-Credentials": "true",
            "Access-Control-Allow-Methods": "*",
            "Access-Control-Allow-Headers": "*"
        }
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