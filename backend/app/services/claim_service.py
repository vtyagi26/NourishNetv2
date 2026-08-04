from sqlalchemy.orm import Session, joinedload
from fastapi import HTTPException

from app.models.claim import Claim, ClaimStatus
from app.models.donation import Donation, DonationStatus
from app.models.user import User, UserRole
from app.models.delivery import Delivery, DeliveryStatus

from app.schemas.claim import ClaimCreate


# ------------------------------------
# Create Claim
# ------------------------------------

def create_claim(
    db: Session,
    claim: ClaimCreate,
    ngo: User
):

    if ngo.role != UserRole.NGO:
        raise HTTPException(
            status_code=403,
            detail="Only NGOs can claim food donations"
        )

    donation = db.query(Donation).filter(
        Donation.id == claim.donation_id
    ).first()

    if donation is None:
        raise HTTPException(
            status_code=404,
            detail="Donation not found"
        )

    if donation.status != DonationStatus.AVAILABLE:
        raise HTTPException(
            status_code=400,
            detail="Donation already claimed"
        )

    existing = db.query(Claim).filter(
        Claim.donation_id == donation.id
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Donation already has a claim"
        )

    db_claim = Claim(
        donation_id=donation.id,
        ngo_id=ngo.id,
        status=ClaimStatus.REQUESTED
    )

    donation.status = DonationStatus.CLAIMED

    db.add(db_claim)

    db.commit()

    db.refresh(db_claim)

    # Eager load relationships to guarantee smooth serialization in FastAPI
    full_claim = db.query(Claim).options(
        joinedload(Claim.donation),
        joinedload(Claim.delivery)
    ).filter(Claim.id == db_claim.id).first()

    return full_claim or db_claim


# ------------------------------------
# My Claims
# ------------------------------------

def get_my_claims(
    db: Session,
    ngo: User
):

    return db.query(Claim).options(
        joinedload(Claim.donation),
        joinedload(Claim.delivery)
    ).filter(
        Claim.ngo_id == ngo.id
    ).order_by(Claim.created_at.desc()).all()


# ------------------------------------
# Get All Claims
# ------------------------------------

def get_all_claims(
    db: Session
):

    return db.query(Claim).all()


# ------------------------------------
# Approve Claim
# ------------------------------------

def approve_claim(
    db: Session,
    claim_id: int
):

    claim = db.query(Claim).filter(
        Claim.id == claim_id
    ).first()

    if claim is None:

        raise HTTPException(
            status_code=404,
            detail="Claim not found"
        )

    claim.status = ClaimStatus.APPROVED

    delivery = Delivery(

        claim_id=claim.id,

        volunteer_id=None,

        current_lat=0,

        current_lng=0,

        status=DeliveryStatus.ASSIGNED

    )

    db.add(delivery)

    db.commit()

    db.refresh(claim)

    return claim


# ------------------------------------
# Reject Claim
# ------------------------------------

def reject_claim(
    db: Session,
    claim_id: int
):

    claim = db.query(Claim).filter(
        Claim.id == claim_id
    ).first()

    if claim is None:

        raise HTTPException(
            status_code=404,
            detail="Claim not found"
        )

    donation = db.query(Donation).filter(
        Donation.id == claim.donation_id
    ).first()

    donation.status = DonationStatus.AVAILABLE

    claim.status = ClaimStatus.CANCELLED

    db.commit()

    db.refresh(claim)

    return claim


# ------------------------------------
# Complete Claim
# ------------------------------------

def complete_claim(
    db: Session,
    claim_id: int
):

    claim = db.query(Claim).filter(
        Claim.id == claim_id
    ).first()

    if claim is None:
        raise HTTPException(
            status_code=404,
            detail="Claim not found"
        )

    donation = db.query(Donation).filter(
        Donation.id == claim.donation_id
    ).first()

    donation.status = DonationStatus.DELIVERED

    claim.status = ClaimStatus.COMPLETED

    db.commit()

    db.refresh(claim)

    return claim


# ------------------------------------
# NGO Completed Claims History
# ------------------------------------
def get_ngo_completed_claims(db: Session, ngo: User):
    claims = db.query(Claim).filter(
        Claim.ngo_id == ngo.id,
        Claim.status == ClaimStatus.COMPLETED
    ).order_by(Claim.created_at.desc()).all()
    
    total_food_received = 0.0
    restaurant_summary = {}
    history_items = []

    for c in claims:
        qty = c.donation.quantity if c.donation else 0.0
        total_food_received += qty
        
        rest_name = c.donation.restaurant.name if (c.donation and c.donation.restaurant) else "Partner Restaurant"
        food_name = c.donation.food_name if c.donation else f"Claim #{c.id}"
        food_type = c.donation.food_type if c.donation else "General Surplus"
        vol_name = c.delivery.volunteer.name if (c.delivery and c.delivery.volunteer) else "Volunteer Partner"
        
        if rest_name not in restaurant_summary:
            restaurant_summary[rest_name] = {
                "restaurant_name": rest_name,
                "total_kg": 0.0,
                "claims_count": 0
            }
        restaurant_summary[rest_name]["total_kg"] += qty
        restaurant_summary[rest_name]["claims_count"] += 1

        history_items.append({
            "claim_id": c.id,
            "donation_id": c.donation_id,
            "food_name": food_name,
            "food_type": food_type,
            "quantity": qty,
            "restaurant_name": rest_name,
            "volunteer_name": vol_name,
            "pickup_address": c.donation.pickup_address if c.donation else "Pending",
            "destination_address": c.delivery.destination_address if (c.delivery and c.delivery.destination_address) else "NGO Distribution Center",
            "completed_at": c.created_at
        })

    return {
        "total_claims": len(claims),
        "total_food_received_kg": round(total_food_received, 2),
        "meals_distributed": int(total_food_received * 2),
        "restaurant_breakdown": list(restaurant_summary.values()),
        "completed_history": history_items
    }