from sqlalchemy import (

    Column,

    Integer,

    String,

    Float,

    DateTime,

    ForeignKey,

    Enum

)

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func


from app.database.base import Base

import enum





class DonationStatus(str, enum.Enum):

    AVAILABLE="AVAILABLE"

    CLAIMED="CLAIMED"

    PICKED_UP="PICKED_UP"

    DELIVERED="DELIVERED"

    CANCELLED="CANCELLED"







class Donation(Base):


    __tablename__="donations"



    id = Column(

        Integer,

        primary_key=True,

        index=True

    )



    restaurant_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )



    food_name = Column(

        String,

        nullable=False

    )



    food_type = Column(

        String

    )



    quantity = Column(

        Float,

        nullable=False

    )



    predicted_waste = Column(

        Float,

        default=0

    )



    pickup_address = Column(

        String

    )



    latitude = Column(

        Float

    )


    longitude = Column(

        Float

    )



    expiry_time = Column(

        DateTime

    )



    status = Column(

        Enum(DonationStatus),

        default=DonationStatus.AVAILABLE

    )



    created_at = Column(

        DateTime,

        server_default=func.now()

    )



    # Relationship


    restaurant = relationship(

        "User",

        back_populates="donations"

    )



    claim = relationship(

        "Claim",

        back_populates="donation",

        uselist=False

    )