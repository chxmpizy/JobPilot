from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db import get_db
from app.models.application import Application
from app.schemas.application import ApplicationCreate, ApplicationOut, ApplicationUpdate , Status

router = APIRouter(prefix="/applications")

def get_404_error(id: int, db: Session) -> Application:
    app_ = db.get(Application, id)
    if app_ is None:
        raise HTTPException(status_code=404, detail="Application not found")
    return app_

@router.post("", response_model=ApplicationOut, status_code=201)
def create(data: ApplicationCreate, db: Session = Depends(get_db)):
    app_ = Application(**data.model_dump())
    db.add(app_)
    db.commit()
    db.refresh(app_)      # ดึง id และ created_at ที่ DB สร้างให้
    return app_

@router.get("", response_model=list[ApplicationOut])
def list_all(status: Status | None = None, db: Session = Depends(get_db)):
    query = select(Application)
    if status is not None:
        query = query.where(Application.status == status)
    query = query.order_by(Application.applied_at.desc().nulls_last(), Application.id.desc())
    return db.scalars(query).all()

@router.get("/{id}", response_model=ApplicationOut)
def get_one(id: int, db: Session = Depends(get_db)):
    return get_404_error(id, db)

@router.put("/{id}", response_model=ApplicationOut)
def update(id: int, data: ApplicationUpdate, db: Session = Depends(get_db)):
    app_ = get_404_error(id, db)
    for key, value in data.model_dump().items():
        setattr(app_, key, value)
    db.commit()
    db.refresh(app_)
    return app_

@router.delete("/{id}", status_code=204)
def delete(id: int, db: Session = Depends(get_db)):
    db.delete(get_404_error(id, db))
    db.commit()
