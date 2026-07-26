from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    Enum
)

from sqlalchemy.orm import relationship

from app.database.base import Base

import enum




class UserRole(str, enum.Enum):

    RESTAURANT = "RESTAURANT"

    NGO = "NGO"

    FOOD_BANK = "FOOD_BANK"

    VOLUNTEER = "VOLUNTEER"

    ADMIN = "ADMIN"






class User(Base):

    __tablename__ = "users"



    id = Column(

        Integer,

        primary_key=True,

        index=True

    )



    name = Column(

        String,

        nullable=False

    )



    email = Column(

        String,

        unique=True,

        index=True,

        nullable=False

    )



    hashed_password = Column(

        String,

        nullable=False

    )



    role = Column(

        Enum(UserRole),

        default=UserRole.RESTAURANT

    )



    is_active = Column(

        Boolean,

        default=True

    )



    # Relationships


    donations = relationship(

        "Donation",

        back_populates="restaurant"

    )



    claims = relationship(

        "Claim",

        back_populates="ngo"

    )



    deliveries = relationship(

        "Delivery",

        back_populates="volunteer"

    )



    notifications = relationship(

        "Notification",

        back_populates="user"

    )