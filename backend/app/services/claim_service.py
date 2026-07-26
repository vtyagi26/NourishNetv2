from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.claim import Claim, ClaimStatus
from app.models.donation import Donation, DonationStatus
from app.models.user import User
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

    return db_claim


# ------------------------------------
# My Claims
# ------------------------------------

def get_my_claims(
    db: Session,
    ngo: User
):

    return db.query(Claim).filter(
        Claim.ngo_id == ngo.id
    ).all()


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