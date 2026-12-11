"""ใส่ใบสมัครตัวอย่าง 10 รายการให้ผู้ใช้ที่สมัครไว้แล้ว รันจาก apps/api: python seed.py you@example.com"""
import sys
from datetime import date, timedelta

from sqlalchemy import func, select

from app.db import SessionLocal
from app.models.application import Application
from app.models.user import User

# (บริษัทสมมติ, ตำแหน่ง, สถานะ, สมัครไปแล้วกี่วัน) None = ยังไม่ได้สมัคร
SAMPLES = [
    ("Siam Cloud", "DevOps Engineer", "interested", None),
    ("Lanna Tech", "Cloud Engineer", "interested", None),
    ("Chao Phraya Labs", "AI Engineer", "interested", None),
    ("Mekong Digital", "Junior DevOps Engineer", "applied", 2),
    ("Andaman Software", "Full-stack Developer", "applied", 4),
    ("Isan Data", "Platform Engineer", "applied", 7),
    ("Bangkok AI Studio", "AI Engineer", "interview", 12),
    ("Phuket Systems", "Cloud Support Engineer", "interview", 15),
    ("Doi Suthep Solutions", "DevOps Engineer", "offer", 25),
    ("Ayutthaya Online", "Backend Developer", "rejected", 30),
]


def seed(email: str) -> None:
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email.lower()))
        if user is None:
            print(f"ไม่พบผู้ใช้ {email} สมัครผ่าน /auth/register ก่อน")
            return

        # นับเฉพาะใบสมัครของคนนี้ ถ้าบัญชีอื่นมีข้อมูลก็ยัง seed ให้บัญชีนี้ได้
        existing = db.scalar(
            select(func.count()).select_from(Application).where(Application.user_id == user.id)
        )
        if existing:
            print(f"มีข้อมูลอยู่แล้ว {existing} รายการ ไม่ได้เพิ่มอะไร")
            return

        today = date.today()
        db.add_all(
            Application(
                user_id=user.id,
                company=company,
                position=position,
                status=status,
                url=f"https://example.com/jobs/{number}",
                applied_at=None if days_ago is None else today - timedelta(days=days_ago),
            )
            for number, (company, position, status, days_ago) in enumerate(SAMPLES, start=1)
        )
        db.commit()
        print(f"เพิ่มใบสมัครตัวอย่าง {len(SAMPLES)} รายการให้ {user.email} แล้ว")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("วิธีใช้: python seed.py you@example.com")
    seed(sys.argv[1])
