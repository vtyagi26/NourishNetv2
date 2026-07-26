from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.user import (
    UserCreate,
    UserLogin,
    UserResponse
)

from app.services.user_service import (
    register_user,
    login_user
)

from app.core.auth import get_current_user

from app.models.user import User


router = APIRouter(

    prefix="/auth",

    tags=["Authentication"]

)


# ------------------------
# Register
# ------------------------

@router.post(
    "/register",
    response_model=UserResponse
)
def register(

    user: UserCreate,

    db: Session = Depends(get_db)

):

    return register_user(
        db,
        user
    )


# ------------------------
# Login
# ------------------------

@router.post(
    "/login"
)
def login(

    user: UserLogin,

    db: Session = Depends(get_db)

):

    return login_user(
        db,
        user
    )


# ------------------------
# Current User
# ------------------------

@router.get(
    "/me",
    response_model=UserResponse
)
def me(

    current_user: User = Depends(
        get_current_user
    )

):

    return current_user