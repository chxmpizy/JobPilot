from pydantic import BaseModel, ConfigDict

class ApplicationCreate(BaseModel):
    company: str
    position: str

class ApplicationOut(ApplicationCreate):
    id: int
    status: str
    model_config = ConfigDict(from_attributes=True)   # แปลง SQLAlchemy object เป็น JSON ได้