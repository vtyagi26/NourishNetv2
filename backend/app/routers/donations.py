from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.donation import (
    DonationCreate,
    DonationUpdate,
    DonationResponse
)

from app.models.user import User

from app.core.auth import get_current_user

from app.services.donation_service import (
    create_donation,
    get_all_donations,
    get_available_donations,
    get_my_donations,
    get_donation,
    update_donation,
    delete_donation,
    get_restaurant_stats
)


router = APIRouter(

    prefix="/donations",

    tags=["Donations"]

)


# ----------------------------------------
# Restaurant Donation Stats
# ----------------------------------------
@router.get("/stats/my")
def stats_my(
    db: Session = Depends(get_db),
    restaurant: User = Depends(get_current_user)
):
    return get_restaurant_stats(db, restaurant)



# ----------------------------------------
# Create Donation
# ----------------------------------------

@router.post(
    "",
    response_model=DonationResponse
)
def create(

    donation: DonationCreate,

    db: Session = Depends(get_db),

    user: User = Depends(get_current_user)

):

    return create_donation(

        db,

        donation,

        user

    )



# ----------------------------------------
# Get All Donations
# ----------------------------------------

@router.get(
    "",
    response_model=list[DonationResponse]
)
def all_donations(

    db: Session = Depends(get_db)

):

    return get_all_donations(db)



# ----------------------------------------
# Available Donations
# ----------------------------------------

@router.get(
    "/available",
    response_model=list[DonationResponse]
)
def available(

    db: Session = Depends(get_db)

):

    return get_available_donations(db)



# ----------------------------------------
# My Donations
# ----------------------------------------

@router.get(
    "/my",
    response_model=list[DonationResponse]
)
def my_donations(

    db: Session = Depends(get_db),

    user: User = Depends(get_current_user)

):

    return get_my_donations(

        db,

        user

    )



# ----------------------------------------
# Donation By ID
# ----------------------------------------

@router.get(
    "/{donation_id}",
    response_model=DonationResponse
)
def donation(

    donation_id: int,

    db: Session = Depends(get_db)

):

    return get_donation(

        db,

        donation_id

    )



# ----------------------------------------
# Update Donation
# ----------------------------------------

@router.put(
    "/{donation_id}",
    response_model=DonationResponse
)
def update(

    donation_id: int,

    update: DonationUpdate,

    db: Session = Depends(get_db),

    user: User = Depends(get_current_user)

):

    return update_donation(

        db,

        donation_id,

        update,

        user

    )



# ----------------------------------------
# Delete Donation
# ----------------------------------------

@router.delete(
    "/{donation_id}"
)
def delete(

    donation_id: int,

    db: Session = Depends(get_db),

    user: User = Depends(get_current_user)

):

    return delete_donation(

        db,

        donation_id,

        user

    )