from sqlalchemy.orm import Session
from fastapi import HTTPException
from datetime import datetime, timedelta

from app.models.delivery import (
    Delivery,
    DeliveryStatus
)
from app.models.user import (
    User,
    UserRole
)
from app.models.claim import Claim, ClaimStatus
from app.models.donation import Donation, DonationStatus


def get_completed_deliveries_15_days(db: Session, volunteer: User):
    cutoff_date = datetime.utcnow() - timedelta(days=15)
    return db.query(Delivery).filter(
        Delivery.volunteer_id == volunteer.id,
        Delivery.status == DeliveryStatus.DELIVERED,
        Delivery.created_at >= cutoff_date
    ).order_by(Delivery.created_at.desc()).all()


# --------------------------------------
# Assign Volunteer
# --------------------------------------
def assign_volunteer(
    db: Session,
    delivery_id: int,
    volunteer_id: int,
    current_user: User
):
    if current_user.role != UserRole.NGO and current_user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=403,
            detail="Only NGOs can assign volunteers to deliveries"
        )

    delivery = db.query(Delivery).filter(
        Delivery.id == delivery_id
    ).first()

    if delivery is None:
        raise HTTPException(
            status_code=404,
            detail="Delivery not found"
        )

    assigned_user = db.query(User).filter(User.id == volunteer_id).first()
    if not assigned_user or assigned_user.role != UserRole.VOLUNTEER:
        raise HTTPException(
            status_code=400,
            detail="Selected user is not a valid volunteer"
        )

    delivery.volunteer_id = assigned_user.id
    delivery.volunteer = assigned_user
    delivery.status = DeliveryStatus.ASSIGNED

    if delivery.claim:
        delivery.claim.status = ClaimStatus.REQUESTED

    db.commit()
    db.refresh(delivery)

    full_delivery = db.query(Delivery).options(
        joinedload(Delivery.volunteer),
        joinedload(Delivery.claim)
    ).filter(Delivery.id == delivery.id).first()

    return full_delivery or delivery


# --------------------------------------
# Accept Delivery
# --------------------------------------
def accept_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)
    delivery.status = DeliveryStatus.ON_THE_WAY
    
    # Auto-release other pending assigned requests for this volunteer back to NGOs
    if delivery.volunteer_id:
        other_deliveries = db.query(Delivery).filter(
            Delivery.volunteer_id == delivery.volunteer_id,
            Delivery.id != delivery_id,
            Delivery.status == DeliveryStatus.ASSIGNED
        ).all()
        for other in other_deliveries:
            other.volunteer_id = None
            other.volunteer = None
            if other.claim:
                other.claim.status = ClaimStatus.REQUESTED

    db.commit()
    db.refresh(delivery)

    full_delivery = db.query(Delivery).options(
        joinedload(Delivery.volunteer),
        joinedload(Delivery.claim)
    ).filter(Delivery.id == delivery.id).first()

    return full_delivery or delivery


# --------------------------------------
# Reject Delivery (Resets claim & unassigns volunteer)
# --------------------------------------
# Replace reject_delivery in app/services/delivery_service.py with this:
def reject_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)
    
    # Unassign volunteer and reset relationship
    delivery.volunteer_id = None
    delivery.volunteer = None
    delivery.status = DeliveryStatus.ASSIGNED 
    
    if delivery.claim:
        delivery.claim.status = ClaimStatus.REQUESTED

    db.commit()
    db.refresh(delivery)

    # Pre-fetch eager loaded object cleanly for response model
    full_delivery = db.query(Delivery).options(
        joinedload(Delivery.volunteer),
        joinedload(Delivery.claim)
    ).filter(Delivery.id == delivery.id).first()

    return full_delivery or delivery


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
# Complete Delivery (Cascades to Claim and Donation)
# --------------------------------------
def complete_delivery(
    db: Session,
    delivery_id: int
):
    delivery = get_delivery(db, delivery_id)

    delivery.status = DeliveryStatus.DELIVERED

    # Propagate completion to parent Claim & Donation so Restaurants and NGOs see it instantly
    if delivery.claim:
        delivery.claim.status = ClaimStatus.COMPLETED
        if delivery.claim.donation:
            delivery.claim.donation.status = DonationStatus.DELIVERED

    db.commit()
    db.refresh(delivery)

    return delivery