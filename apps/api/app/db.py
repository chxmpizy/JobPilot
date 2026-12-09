from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from app.config import settings

engine = create_engine(settings.database_url , pool_pre_ping=True)        # ตัวเชื่อมต่อ (สร้างครั้งเดียว)
SessionLocal = sessionmaker(bind=engine)              # โรงงานผลิต session

class Base(DeclarativeBase):                          # ทุก model สืบทอดจากตัวนี้
    pass

def get_db():                                         # FastAPI dependency: 1 request = 1 session
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()