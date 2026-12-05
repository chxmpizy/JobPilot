from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.application import Application
from app.schemas.application import ApplicationCreate, ApplicationOut

router = APIRouter(prefix="/applications")

@router.post("", response_model=ApplicationOut)
def create(data: ApplicationCreate, db: Session = Depends(get_db)):
    app_ = Application(**data.model_dump())
    db.add(app_)
    db.commit()
    db.refresh(app_)      # ดึง id และ created_at ที่ DB สร้างให้
    return app_

@router.get("", response_model=list[ApplicationOut])
def list_all(db: Session = Depends(get_db)):
    return db.scalars(select(Application)).all()