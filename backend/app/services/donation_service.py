from sqlalchemy.orm import Session
from fastapi import HTTPException


from app.models.donation import (
    Donation,
    DonationStatus
)

from app.models.user import (
    User,
    UserRole
)

from app.schemas.donation import (
    DonationCreate,
    DonationUpdate
)




# ----------------------------------------
# Create Donation
# ----------------------------------------

def create_donation(
    db: Session,
    donation: DonationCreate,
    restaurant: User
):


    if restaurant.role != UserRole.RESTAURANT:

        raise HTTPException(
            status_code=403,
            detail="Only restaurants can create donations"
        )



    db_donation = Donation(

        restaurant_id=restaurant.id,

        food_name=donation.food_name,

        food_type=donation.food_type,

        quantity=donation.quantity,

        predicted_waste=donation.predicted_waste,

        pickup_address=donation.pickup_address,

        latitude=donation.latitude,

        longitude=donation.longitude,

        expiry_time=donation.expiry_time

    )


    db.add(db_donation)

    db.commit()

    db.refresh(db_donation)


    return db_donation





# ----------------------------------------
# Get All Donations
# ----------------------------------------

def get_all_donations(
    db: Session
):

    return db.query(Donation).all()





# ----------------------------------------
# Available Donations
# ----------------------------------------

def get_available_donations(
    db: Session
):

    return db.query(Donation).filter(
        Donation.status == DonationStatus.AVAILABLE
    ).order_by(Donation.expiry_time.asc()).all()





# ----------------------------------------
# My Donations
# ----------------------------------------

def get_my_donations(
    db: Session,
    restaurant: User
):

    return db.query(Donation).filter(
        Donation.restaurant_id == restaurant.id
    ).all()





# ----------------------------------------
# Donation By ID
# ----------------------------------------

def get_donation(
    db: Session,
    donation_id:int
):

    donation = db.query(Donation).filter(
        Donation.id == donation_id
    ).first()


    if donation is None:

        raise HTTPException(
            status_code=404,
            detail="Donation not found"
        )


    return donation





# ----------------------------------------
# Update Donation
# ----------------------------------------

def update_donation(
    db: Session,
    donation_id:int,
    update:DonationUpdate,
    restaurant:User
):


    donation = get_donation(
        db,
        donation_id
    )


    if donation.restaurant_id != restaurant.id:

        raise HTTPException(
            status_code=403,
            detail="Not allowed"
        )



    donation.food_name = update.food_name

    donation.food_type = update.food_type

    donation.quantity = update.quantity

    donation.pickup_address = update.pickup_address

    donation.latitude = update.latitude

    donation.longitude = update.longitude

    donation.expiry_time = update.expiry_time



    db.commit()

    db.refresh(donation)


    return donation





# ----------------------------------------
# Delete Donation
# ----------------------------------------

def delete_donation(
    db: Session,
    donation_id:int,
    restaurant:User
):

    donation = get_donation(
        db,
        donation_id
    )


    if donation.restaurant_id != restaurant.id:

        raise HTTPException(
            status_code=403,
            detail="Not allowed"
        )



    db.delete(donation)

    db.commit()



    return {
        "message":"Donation deleted"
    }


# ----------------------------------------
# Restaurant Stats (STRICTLY Completed Deliveries Only)
# ----------------------------------------
def get_restaurant_stats(db: Session, restaurant: User):
    all_donations = db.query(Donation).filter(Donation.restaurant_id == restaurant.id).all()
    
    # Filter donations strictly marked as DELIVERED by volunteer
    completed_donations = [d for d in all_donations if d.status == DonationStatus.DELIVERED]
    
    total_food_saved_kg = sum(d.quantity for d in completed_donations)
    meals_provided = int(total_food_saved_kg * 2)
    
    locations_map = {}
    completed_list = []

    for d in completed_donations:
        claim = d.claim
        vol_name = "Volunteer Partner"
        ngo_name = "NGO Partner"
        dest_addr = d.pickup_address or "Delivery Destination"

        if claim:
            if claim.ngo:
                ngo_name = claim.ngo.name
            if claim.delivery:
                if claim.delivery.volunteer:
                    vol_name = claim.delivery.volunteer.name
                if claim.delivery.destination_address:
                    dest_addr = claim.delivery.destination_address

        key = f"{ngo_name} - {dest_addr}"
        if key not in locations_map:
            locations_map[key] = {
                "ngo_name": ngo_name,
                "destination_address": dest_addr,
                "total_kg": 0.0,
                "count": 0,
                "last_delivered": d.created_at
            }
        locations_map[key]["total_kg"] += d.quantity
        locations_map[key]["count"] += 1

        completed_list.append({
            "donation_id": d.id,
            "food_name": d.food_name,
            "food_type": d.food_type,
            "quantity": d.quantity,
            "ngo_name": ngo_name,
            "volunteer_name": vol_name,
            "destination_address": dest_addr,
            "delivered_at": d.created_at
        })

    return {
        "total_created_donations": len(all_donations),
        "completed_count": len(completed_donations),
        "total_food_saved_kg": round(total_food_saved_kg, 2),
        "meals_provided": meals_provided,
        "locations_breakdown": list(locations_map.values()),
        "completed_history": completed_list
    }