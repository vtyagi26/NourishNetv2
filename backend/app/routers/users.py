from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.user import UserResponse

from app.services.user_service import (
    get_all_users,
    get_users_by_role
)


router = APIRouter(

    prefix="/users",

    tags=["Users"]

)


# -----------------------------
# All Users
# -----------------------------

@router.get(
    "",
    response_model=list[UserResponse]
)
def users(

    db: Session = Depends(get_db)

):

    return get_all_users(
        db
    )


# -----------------------------
# Users By Role
# -----------------------------

@router.get(
    "/role/{role}",
    response_model=list[UserResponse]
)
def role_users(

    role: str,

    db: Session = Depends(get_db)

):

    return get_users_by_role(
        db,
        role
    )