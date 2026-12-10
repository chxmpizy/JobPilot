from datetime import datetime, timedelta, timezone

import jwt
from pwdlib import PasswordHash

from app.config import settings

ALGORITHM = "HS256"
password_hash = PasswordHash.recommended() 

def hash_password (password : str) -> str :
    return password_hash.hash(password)

def verify_password (password : str , hashed : str) -> bool:
    return password_hash.verify(password , hash_password)

def create_access_token (user_id : int) -> str :
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    payload = {"sub": str(user_id), "exp": expire}  # sub = ผู้ใช้คนไหน, exp = หมดอายุเมื่อไร

    return jwt.encode(payload , settings.secret_key , algorithm=ALGORITHM)

def read_user_id (token : str) -> int | None : 
    try : 
        payload = jwt.decode(token , settings.secret_key , algorithms=[ALGORITHM])
        return int(payload["sub"])
    except (jwt.InvalidTokenError, KeyError, ValueError):
        return None