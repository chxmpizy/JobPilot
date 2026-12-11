from datetime import date, datetime
from sqlalchemy import ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column
from app.db import Base

class Application(Base):
    __tablename__ = "applications"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    company: Mapped[str] = mapped_column(String(200))
    position: Mapped[str] = mapped_column(String(200))
    status: Mapped[str] = mapped_column(String(20), default="interested")
    url: Mapped[str | None] = mapped_column(String(2000))
    applied_at: Mapped[date | None]
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())
