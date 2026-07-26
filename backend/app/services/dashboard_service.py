from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.donation import Donation, DonationStatus
from app.models.claim import Claim
from app.models.delivery import Delivery
from app.models.user import User



# ----------------------------------------
# Platform Dashboard
# ----------------------------------------

def platform_dashboard(db: Session):

    total_users = db.query(User).count()

    total_donations = db.query(Donation).count()

    available = db.query(Donation).filter(
        Donation.status == DonationStatus.AVAILABLE
    ).count()

    delivered = db.query(Donation).filter(
        Donation.status == DonationStatus.DELIVERED
    ).count()

    total_claims = db.query(Claim).count()

    total_deliveries = db.query(Delivery).count()


    total_food = db.query(
        func.sum(Donation.quantity)
    ).scalar() or 0


    meals = int(total_food * 2)


    carbon_saved = round(
        total_food * 2.5,
        2
    )


    return {

        "total_food_saved_kg": float(total_food),

        "meals_provided": meals,

        "carbon_saved_kg": carbon_saved,

        "weekly_trend": weekly_chart(db)

    }



# ----------------------------------------
# Weekly Chart
# ----------------------------------------

def weekly_chart(db: Session):

    days = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ]


    chart = []


    for day in days:

        chart.append(
            {
                "day": day,
                "kg": 0
            }
        )


    return chart