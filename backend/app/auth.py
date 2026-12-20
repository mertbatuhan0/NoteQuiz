from pwdlib import PasswordHash
import jwt
import os
from fastapi import HTTPException
from fastapi import Header, Depends
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models import Users


def hash_password(password:str) -> str:
    password_hash = PasswordHash.recommended()
    return password_hash.hash(password)


def verify_password(password:str, hashed_password:str) -> bool:
    password_hash = PasswordHash.recommended()
    return password_hash.verify(password, hashed_password)


def token_response(access_token:str, user) -> dict:
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

def create_access_token(data: dict, expires_delta: int = 3600) -> str:
    to_encode = data.copy()
    from datetime import datetime, timedelta, timezone
    expire = datetime.now(timezone.utc) + timedelta(seconds=expires_delta)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, os.getenv("SECRET_KEY"), algorithm=os.getenv("ALGORITHM"))
    return encoded_jwt


def decode_access_token(token: str) -> dict:
    try:
        decoded_jwt = jwt.decode(token, os.getenv("SECRET_KEY"), algorithms=[os.getenv("ALGORITHM")])
        return decoded_jwt
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


def get_token_from_header(authorization: str) -> str:
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")
    try:
        scheme, token = authorization.split()
        if scheme.lower() != "bearer":
            raise HTTPException(status_code=401, detail="Invalid authentication scheme")
        return token
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid authorization header format")


def get_current_user( authorization: str | None = Header(default=None), db: Session = Depends(get_db),):
    token = get_token_from_header(authorization)
    payload = decode_access_token(token)
    username = payload.get("sub")

    if not username:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(Users).filter(Users.username == username).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user