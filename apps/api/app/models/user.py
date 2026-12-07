from datetime import datetime
from sqlalchemy import Enum, String, func
from sqlalchemy.orm import Mapped, mapped_column
from app.db import Base

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(200))
    email: Mapped[str] = mapped_column(String(200), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(200))
    role: Mapped[str] = mapped_column(
        Enum("candidate", "employer", "admin", name="user_role"),
        default="candidate",
    )
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())