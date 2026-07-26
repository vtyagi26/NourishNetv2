from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.core.auth import get_current_user
from app.models.user import User

from app.models.delivery import Delivery 

from app.schemas.delivery import (
    DeliveryResponse,
    LocationUpdate,
    DeliveryCreate
)

from app.services.delivery_service import (
    assign_volunteer,
    get_delivery,
    my_deliveries,
    update_location,
    complete_delivery,
    accept_delivery,
    accept_delivery,  # Just keeping imports clean
    reject_delivery
)

router = APIRouter(
    prefix="/deliveries",
    tags=["Deliveries"]
)


# ---------------------------------------
# Create or Update Delivery (Upsert Endpoint)
# ---------------------------------------
@router.post("/", response_model=DeliveryResponse)
def create_or_update(
    delivery_in: DeliveryCreate,
    db: Session = Depends(get_db)
):
    existing_delivery = db.query(Delivery).filter(Delivery.claim_id == delivery_in.claim_id).first()
    
    if existing_delivery:
        existing_delivery.volunteer_id = delivery_in.volunteer_id
        existing_delivery.status = "ASSIGNED"
        db.commit()
        db.refresh(existing_delivery)
        return existing_delivery

    new_delivery = Delivery(
        claim_id=delivery_in.claim_id,
        volunteer_id=delivery_in.volunteer_id,
        current_lat=0.0,
        current_lng=0.0,
        status="ASSIGNED"
    )
    
    db.add(new_delivery)
    db.commit()
    db.refresh(new_delivery)
    
    return new_delivery


# ---------------------------------------
# Assign Volunteer (To Existing Delivery)
# ---------------------------------------
@router.put(
    "/{delivery_id}/assign",
    response_model=DeliveryResponse
)
def assign(
    delivery_id: int,
    db: Session = Depends(get_db),
    volunteer: User = Depends(get_current_user)
):
    return assign_volunteer(
        db,
        delivery_id,
        volunteer
    )


# ---------------------------------------
# Accept Delivery (Volunteer Action)
# ---------------------------------------
# Replace the accept route in delivery.py with this:
@router.put(
    "/{delivery_id}/accept",
    response_model=DeliveryResponse
)
def accept(
    delivery_id: int,
    db: Session = Depends(get_db),
    volunteer: User = Depends(get_current_user)  # Added user dependency
):
    return accept_delivery(db, delivery_id)


# ---------------------------------------
# Reject Delivery (Volunteer Action)
# ---------------------------------------
@router.put(
    "/{delivery_id}/reject",
    response_model=DeliveryResponse
)
def reject(
    delivery_id: int,
    db: Session = Depends(get_db)
):
    return reject_delivery(db, delivery_id)


# ---------------------------------------
# My Deliveries
# ---------------------------------------
@router.get(
    "/my",
    response_model=list[DeliveryResponse]
)
def my(
    db: Session = Depends(get_db),
    volunteer: User = Depends(get_current_user)
):
    return my_deliveries(
        db,
        volunteer
    )


# ---------------------------------------
# Update Location
# ---------------------------------------
@router.put(
    "/{delivery_id}/location",
    response_model=DeliveryResponse
)
def location(
    delivery_id: int,
    update: LocationUpdate,
    db: Session = Depends(get_db)
):
    return update_location(
        db,
        delivery_id,
        update.current_lat,
        update.current_lng,
        update.status
    )


# ---------------------------------------
# Complete Delivery
# ---------------------------------------
@router.put(
    "/{delivery_id}/complete",
    response_model=DeliveryResponse
)
def complete(
    delivery_id: int,
    db: Session = Depends(get_db)
):
    return complete_delivery(
        db,
        delivery_id
    )


# ---------------------------------------
# Get Delivery By ID
# Keep this LAST because /my also matches
# ---------------------------------------
@router.get(
    "/{delivery_id}",
    response_model=DeliveryResponse
)
def delivery(
    delivery_id: int,
    db: Session = Depends(get_db)
):
    return get_delivery(
        db,
        delivery_id
    )