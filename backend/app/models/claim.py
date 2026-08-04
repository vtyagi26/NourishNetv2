from sqlalchemy import (

    Column,

    Integer,

    ForeignKey,

    Enum,

    DateTime

)

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func


from app.database.base import Base

import enum





class ClaimStatus(str, enum.Enum):

    REQUESTED="REQUESTED"

    APPROVED="APPROVED"

    PENDING="PENDING"

    COMPLETED="COMPLETED"

    CANCELLED="CANCELLED"







class Claim(Base):


    __tablename__="claims"



    id = Column(

        Integer,

        primary_key=True

    )



    donation_id = Column(
    Integer,
    ForeignKey("donations.id"),
    nullable=False
    )


    ngo_id = Column(
    Integer,
    ForeignKey("users.id"),
    nullable=False
    )



    status = Column(

        Enum(ClaimStatus),

        default=ClaimStatus.REQUESTED

    )



    created_at = Column(

        DateTime,

        server_default=func.now()

    )



    donation = relationship(

        "Donation",

        back_populates="claim"

    )



    ngo = relationship(

        "User",

        back_populates="claims"

    )



    delivery = relationship(

        "Delivery",

        back_populates="claim",

        uselist=False

    )