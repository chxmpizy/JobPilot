from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.application import Application
from app.models.user import User
from app.routers.auth import get_current_user
from app.schemas.application import ApplicationCreate, ApplicationOut, ApplicationUpdate , Status

router = APIRouter(prefix="/applications")

def get_own_or_404(id: int, user: User, db: Session) -> Application:
    app_ = db.get(Application, id)
    # ของคนอื่นตอบ 404 เหมือนไม่มีอยู่ จะได้ไม่รู้ว่า id นี้มีจริง
    if app_ is None or app_.user_id != user.id:
        raise HTTPException(status_code=404, detail="Application not found")
    return app_

@router.post("", response_model=ApplicationOut, status_code=201)
def create(data: ApplicationCreate, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    app_ = Application(**data.model_dump(), user_id=user.id)   # เจ้าของคือคนที่ login ไม่ใช่ค่าที่ส่งมา
    db.add(app_)
    db.commit()
    db.refresh(app_)      # ดึง id และ created_at ที่ DB สร้างให้
    return app_

@router.get("", response_model=list[ApplicationOut])
def list_all(status: Status | None = None, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    query = select(Application).where(Application.user_id == user.id)
    if status is not None:
        query = query.where(Application.status == status)
    query = query.order_by(Application.applied_at.desc().nulls_last(), Application.id.desc())
    return db.scalars(query).all()

@router.get("/{id}", response_model=ApplicationOut)
def get_one(id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_own_or_404(id, user, db)

@router.put("/{id}", response_model=ApplicationOut)
def update(id: int, data: ApplicationUpdate, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    app_ = get_own_or_404(id, user, db)
    for key, value in data.model_dump().items():
        setattr(app_, key, value)
    db.commit()
    db.refresh(app_)
    return app_

@router.delete("/{id}", status_code=204)
def delete(id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db.delete(get_own_or_404(id, user, db))
    db.commit()