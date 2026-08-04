from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.core.auth import get_current_user

from app.models.user import User

from app.schemas.claim import (
    ClaimCreate,
    ClaimResponse
)

from app.services.claim_service import *

router = APIRouter(

    prefix="/claims",

    tags=["Claims"]

)


# -------------------------------------
# Create Claim
# -------------------------------------

@router.post(
    "",
    response_model=ClaimResponse
)
def create(

    claim: ClaimCreate,

    db: Session = Depends(get_db),

    ngo: User = Depends(get_current_user)

):

    return create_claim(
        db,
        claim,
        ngo
    )


# -------------------------------------
# Completed Claims History (NGO)
# -------------------------------------
@router.get("/completed-history")
def completed_history(
    db: Session = Depends(get_db),
    ngo: User = Depends(get_current_user)
):
    return get_ngo_completed_claims(db, ngo)


# -------------------------------------
# My Claims
# -------------------------------------

@router.get(
    "/my",
    response_model=list[ClaimResponse]
)
def my_claims(

    db: Session = Depends(get_db),

    ngo: User = Depends(get_current_user)

):

    return get_my_claims(
        db,
        ngo
    )


# -------------------------------------
# All Claims
# -------------------------------------

@router.get(
    "",
    response_model=list[ClaimResponse]
)
def claims(

    db: Session = Depends(get_db)

):

    return get_all_claims(db)


# -------------------------------------
# Approve Claim
# -------------------------------------

@router.put(
    "/{claim_id}/approve",
    response_model=ClaimResponse
)
def approve(

    claim_id: int,

    db: Session = Depends(get_db)

):

    return approve_claim(
        db,
        claim_id
    )


# -------------------------------------
# Reject Claim
# -------------------------------------

@router.put(
    "/{claim_id}/reject",
    response_model=ClaimResponse
)
def reject(

    claim_id: int,

    db: Session = Depends(get_db)

):

    return reject_claim(
        db,
        claim_id
    )


# -------------------------------------
# Complete Claim
# -------------------------------------

@router.put(
    "/{claim_id}/complete",
    response_model=ClaimResponse
)
def complete(

    claim_id: int,

    db: Session = Depends(get_db)

):

    return complete_claim(
        db,
        claim_id
    )