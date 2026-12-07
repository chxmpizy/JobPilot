from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

Status = Literal["interested", "applied", "interview", "offer", "rejected"]

class ApplicationCreate(BaseModel):
    company: str = Field(min_length=1, max_length=200)
    position: str = Field(min_length=1, max_length=200)
    url: str | None = Field(default=None, max_length=2000)
    applied_at: date | None = None                    # ยังไม่สมัคร = ไม่มีวันที่

class ApplicationUpdate(ApplicationCreate):           # PUT = ส่งข้อมูลมาครบทั้งรายการ
    status: Status

class ApplicationOut(ApplicationCreate):
    id: int
    status: str
    model_config = ConfigDict(from_attributes=True)   # แปลง SQLAlchemy object เป็น JSON ได้
