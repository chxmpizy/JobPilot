from pydantic import BaseModel, ConfigDict, Field


class UserCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    email: str = Field(max_length=200, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    password: str = Field(min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: str
    password: str


class UserOut(BaseModel):  # ไม่มี password_hash ห้ามส่งกลับไปเด็ดขาด
    id: int
    name: str
    email: str
    role: str
    model_config = ConfigDict(from_attributes=True)