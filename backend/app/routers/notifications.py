from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.core.auth import get_current_user

from app.models.user import User

from app.schemas.notification import NotificationResponse
from app.services.notification_service import (
    get_notifications,
    mark_read
)

router = APIRouter(

    prefix="/notifications",

    tags=["Notifications"]

)


@router.get(

    "",

    response_model=list[NotificationResponse]

)
def notifications(

    db: Session = Depends(get_db),

    user: User = Depends(get_current_user)

):

    return get_notifications(

        db,

        user

    )


@router.put(

    "/{notification_id}"

)
def read(

    notification_id: int,

    db: Session = Depends(get_db)

):

    return mark_read(

        db,

        notification_id

    )