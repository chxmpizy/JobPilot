from fastapi import APIRouter, Cookie, Depends, HTTPException, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import settings
from app.db import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserLogin, UserOut
from app.security import create_access_token, hash_password, read_user_id, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])
COOKIE_NAME = "access_token"


def get_current_user(
    access_token: str | None = Cookie(default=None), db: Session = Depends(get_db)
) -> User:
    """ใช้เป็น dependency ใน endpoint ที่ต้อง login ก่อน"""
    user_id = read_user_id(access_token) if access_token else None
    user = db.get(User, user_id) if user_id is not None else None
    if user is None:
        raise HTTPException(status_code=401, detail="กรุณาเข้าสู่ระบบ")
    return user


@router.post("/register", response_model=UserOut, status_code=201)
def register(data: UserCreate, db: Session = Depends(get_db)):
    email = data.email.lower()
    if db.scalar(select(User).where(User.email == email)):
        raise HTTPException(status_code=409, detail="อีเมลนี้มีผู้ใช้แล้ว")
    user = User(name=data.name, email=email, password_hash=hash_password(data.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=UserOut)
def login(data: UserLogin, response: Response, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == data.email.lower()))
    # ตอบข้อความเดียวกันทั้งอีเมลผิดและรหัสผิด คนอื่นจะได้เดาไม่ได้ว่าอีเมลไหนมีบัญชี
    if user is None or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="อีเมลหรือรหัสผ่านไม่ถูกต้อง")
    response.set_cookie(
        COOKIE_NAME,
        create_access_token(user.id),
        max_age=settings.access_token_expire_minutes * 60,
        httponly=True,  # JavaScript อ่านไม่ได้ กัน XSS ขโมย token
        samesite="lax",
        secure=settings.cookie_secure,  # True เมื่อใช้ https (สัปดาห์ที่ 4)
    )
    return user


@router.post("/logout", status_code=204)
def logout(response: Response):
    response.delete_cookie(COOKIE_NAME)


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)):
    return user

