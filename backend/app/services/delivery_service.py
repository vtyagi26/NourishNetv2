from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.delivery import (
    Delivery,
    DeliveryStatus
)
from app.models.user import (
    User,
    UserRole
)
from app.models.claim import Claim, ClaimStatus


# --------------------------------------
# Assign Volunteer
# --------------------------------------
def assign_volunteer(
    db: Session,
    delivery_id: int,
    volunteer: User
):
    if volunteer.role != UserRole.VOLUNTEER:
        raise HTTPException(
            status_code=403,
            detail="Only volunteers can accept deliveries"
        )

    delivery = db.query(Delivery).filter(
        Delivery.id == delivery_id
    ).first()

    if delivery is None:
        raise HTTPException(
            status_code=404,
            detail="Delivery not found"
        )

    if delivery.volunteer_id is not None:
        raise HTTPException(
            status_code=400,
            detail="Volunteer already assigned"
        )

    delivery.volunteer_id = volunteer.id
    delivery.status = DeliveryStatus.ASSIGNED

    db.commit()
    db.refresh(delivery)

    return delivery


# --------------------------------------
# Accept Delivery
# --------------------------------------
def accept_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)
    delivery.status = DeliveryStatus.ON_THE_WAY
    
    db.commit()
    db.refresh(delivery)
    return delivery


# --------------------------------------
# Reject Delivery (Resets claim & unassigns volunteer)
# --------------------------------------
# Replace reject_delivery in app/services/delivery_service.py with this:
def reject_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)
    
    # Unassign volunteer and reset status
    delivery.volunteer_id = None
    delivery.status = DeliveryStatus.ASSIGNED 
    
    # Safely update parent claim status if it exists
    try:
        if hasattr(delivery, "claim") and delivery.claim:
            delivery.claim.status = ClaimStatus.PENDING
        elif hasattr(delivery, "claim_id") and delivery.claim_id:
            claim = db.query(Claim).filter(Claim.id == delivery.claim_id).first()
            if claim:
                claim.status = ClaimStatus.PENDING
    except Exception as e:
        print("Warning: Could not update parent claim on rejection:", e)

    db.commit()
    db.refresh(delivery)
    return delivery


# --------------------------------------
# Update Location
# --------------------------------------
def update_location(
    db: Session,
    delivery_id: int,
    lat: float,
    lng: float,
    status: str | None = None
):
    delivery = db.query(Delivery).filter(
        Delivery.id == delivery_id
    ).first()

    if delivery is None:
        raise HTTPException(
            status_code=404,
            detail="Delivery not found"
        )

    delivery.current_lat = lat
    delivery.current_lng = lng

    if status:
        try:
            delivery.status = DeliveryStatus(status)
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail="Invalid delivery status"
            )

    db.commit()
    db.refresh(delivery)

    return delivery


# --------------------------------------
# Get Delivery
# --------------------------------------
def get_delivery(
    db: Session,
    delivery_id: int
):
    delivery = db.query(Delivery).filter(
        Delivery.id == delivery_id
    ).first()

    if delivery is None:
        raise HTTPException(
            status_code=404,
            detail="Delivery not found"
        )

    return delivery


# --------------------------------------
# Get Volunteer Deliveries
# --------------------------------------
def my_deliveries(
    db: Session,
    volunteer: User
):
    return db.query(Delivery).filter(
        Delivery.volunteer_id == volunteer.id
    ).all()


# --------------------------------------
# Complete Delivery (Cascades to Claim)
# --------------------------------------
def complete_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)

    delivery.status = DeliveryStatus.DELIVERED

    # Propagate completion to parent Claim so Restaurants and NGOs see it instantly
    if delivery.claim:
        delivery.claim.status = ClaimStatus.COMPLETED

    db.commit()
    db.refresh(delivery)

    return delivery