from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.user import User

from app.schemas.user import (
    UserCreate,
    UserLogin
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)



# ---------------------------------------
# Register User
# ---------------------------------------

def register_user(
    db: Session,
    user: UserCreate
):

    existing = db.query(User).filter(
        User.email == user.email
    ).first()


    if existing:

        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )



    db_user = User(

        name=user.name,

        email=user.email,

        hashed_password=hash_password(
            user.password
        ),

        role=user.role

    )


    db.add(db_user)

    db.commit()

    db.refresh(db_user)


    return db_user





# ---------------------------------------
# Login
# ---------------------------------------

def login_user(
    db: Session,
    user: UserLogin
):

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()



    if not db_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )



    if not verify_password(
        user.password,
        db_user.hashed_password
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )



    if not db_user.is_active:

        raise HTTPException(
            status_code=403,
            detail="Account disabled"
        )



    token = create_access_token(

        {
            "sub": str(db_user.id)
        }

    )


    return {

        "access_token": token,

        "token_type": "bearer"

    }





# ---------------------------------------
# Get User
# ---------------------------------------

def get_user(
    db: Session,
    user_id:int
):

    return db.query(User).filter(
        User.id == user_id
    ).first()





# ---------------------------------------
# All Users
# ---------------------------------------

def get_all_users(
    db: Session
):

    return db.query(User).all()





# ---------------------------------------
# Users By Role
# ---------------------------------------

def get_users_by_role(
    db: Session,
    role:str
):

    return db.query(User).filter(
        User.role == role
    ).all()