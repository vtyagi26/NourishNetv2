from sqlalchemy.orm import Session

from app.models.notification import Notification
from app.models.user import User


# --------------------------------------
# Create Notification
# --------------------------------------

def create_notification(

    db: Session,

    user_id: int,

    message: str

):

    notification = Notification(

        user_id=user_id,

        message=message

    )

    db.add(notification)

    db.commit()

    db.refresh(notification)

    return notification


# --------------------------------------
# Get Notifications
# --------------------------------------

def get_notifications(

    db: Session,

    user: User

):

    return db.query(Notification).filter(

        Notification.user_id == user.id

    ).order_by(

        Notification.created_at.desc()

    ).all()


# --------------------------------------
# Mark Read
# --------------------------------------

def mark_read(

    db: Session,

    notification_id: int

):

    notification = db.query(Notification).filter(

        Notification.id == notification_id

    ).first()

    if notification:

        notification.is_read = True

        db.commit()

        db.refresh(notification)

    return notification