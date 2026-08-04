from sqlalchemy import (

    Column,

    Integer,

    Float,

    String,

    ForeignKey,

    Enum,

    DateTime

)

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func


from app.database.base import Base

import enum






class DeliveryStatus(str, enum.Enum):


    ASSIGNED="ASSIGNED"

    PICKED_UP="PICKED_UP"

    ON_THE_WAY="ON_THE_WAY"

    DELIVERED="DELIVERED"







class Delivery(Base):


    __tablename__="deliveries"



    id = Column(

        Integer,

        primary_key=True

    )



    claim_id = Column(
    Integer,
    ForeignKey("claims.id"),
    nullable=False,
    unique=True
)


    volunteer_id = Column(
        Integer,
    ForeignKey("users.id"),
    nullable=True
)



    current_lat = Column(

        Float,

        default=0

    )



    current_lng = Column(

        Float,

        default=0

    )



    destination_address = Column(

        String,

        nullable=True

    )



    dest_lat = Column(

        Float,

        default=0.0

    )



    dest_lng = Column(

        Float,

        default=0.0

    )



    status = Column(

        Enum(DeliveryStatus),

        default=DeliveryStatus.ASSIGNED

    )



    created_at = Column(

        DateTime,

        server_default=func.now()

    )



    claim = relationship(

        "Claim",

        back_populates="delivery"

    )



    volunteer = relationship(

        "User",

        back_populates="deliveries"

    )