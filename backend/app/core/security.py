from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
import bcrypt

from app.core.config import settings


# ----------------------------
# Password Hashing
# ----------------------------

def hash_password(password: str) -> str:
    pwd_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(pwd_bytes, salt).decode('utf-8')


def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))
    except Exception:
        return False





# ----------------------------
# JWT Creation
# ----------------------------

def create_access_token(

    data:dict,

    expires_delta:timedelta | None = None

):


    to_encode = data.copy()



    if expires_delta:

        expire = datetime.now(timezone.utc) + expires_delta

    else:

        expire = datetime.now(timezone.utc) + timedelta(

            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES

        )



    to_encode.update(

        {

            "exp":expire

        }

    )



    encoded_jwt = jwt.encode(

        to_encode,

        settings.JWT_SECRET_KEY,

        algorithm=settings.JWT_ALGORITHM

    )



    return encoded_jwt





# ----------------------------
# Decode JWT
# ----------------------------

def decode_access_token(token:str):

    try:

        payload = jwt.decode(

            token,

            settings.JWT_SECRET_KEY,

            algorithms=[settings.JWT_ALGORITHM]

        )


        return payload


    except JWTError:

        return None