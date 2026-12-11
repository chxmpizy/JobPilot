"""ใส่ใบสมัครตัวอย่าง 10 รายการ รันจาก apps/api: python seed.py"""
from datetime import date, timedelta

from sqlalchemy import func, select

from app.db import SessionLocal
from app.models.application import Application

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


def seed() -> None:
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email.lower()))
        if user is None:
            print(f"ไม่พบผู้ใช้ {email} สมัครผ่าน /auth/register ก่อน")
            return
        existing = db.scalar(select(func.count()).select_from(Application))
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
        print(f"เพิ่มใบสมัครตัวอย่าง {len(SAMPLES)} รายการแล้ว")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("วิธีใช้: python seed.py you@example.com")
    seed(sys.argv[1])
