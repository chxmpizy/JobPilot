import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.config import settings
from app.db import Base, get_db
from app.main import app

# ฐานข้อมูลสำหรับ test เท่านั้น ตั้งค่า TEST_DATABASE_URL ใน .env (แยกจาก DATABASE_URL ตัวจริง)
engine = create_engine(settings.test_database_url, connect_args={"connect_timeout": 15})  # เผื่อเวลา Neon ตื่น
TestSession = sessionmaker(bind=engine)

# กันพลาด: fixture ด้านล่างลบตารางทิ้งทุกครั้ง ห้ามชี้ไปฐานข้อมูลจริง
if not (engine.url.database or "").endswith("_test"):
    raise RuntimeError("TEST_DATABASE_URL must point to a database ending in _test")


@pytest.fixture
def client():
    """API ที่ต่อกับฐานข้อมูล test ซึ่งว่างเปล่าทุกครั้งที่เริ่ม test ใหม่"""
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)

    def get_test_db():
        with TestSession() as db:
            yield db

    app.dependency_overrides[get_db] = get_test_db    # สลับฐานข้อมูลจริงเป็นฐานข้อมูล test
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
    Base.metadata.drop_all(engine)


@pytest.fixture
def make_application(client):
    """สร้างใบสมัคร 1 รายการผ่าน API แล้วคืน JSON ที่ได้"""

    def _make(company="Acme", status="interested", applied_at=None):
        data = {"company": company, "position": "DevOps", "applied_at": applied_at}
        created = client.post("/applications", json=data).json()
        if status == "interested":
            return created
        return client.put(f"/applications/{created['id']}", json={**data, "status": status}).json()

    return _make
