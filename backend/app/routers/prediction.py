from fastapi import APIRouter

from app.schemas.prediction import (
    PredictionRequest,
    PredictionResponse
)

from app.services.prediction_service import predict_waste

router = APIRouter(

    prefix="/api/v1",

    tags=["Prediction"]

)


@router.post(

    "/predict-waste",

    response_model=PredictionResponse

)
def predict(

    data: PredictionRequest

):

    return predict_waste(data)