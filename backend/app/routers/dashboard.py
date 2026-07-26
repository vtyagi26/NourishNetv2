from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.services.dashboard_service import *

router = APIRouter(

    prefix="/dashboard",

    tags=["Dashboard"]

)


@router.get("/metrics")
def metrics(

    db: Session = Depends(get_db)

):

    return platform_dashboard(db)


@router.get("/weekly")
def weekly(

    db: Session = Depends(get_db)

):

    return weekly_chart(db)