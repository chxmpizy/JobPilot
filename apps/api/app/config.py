from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg://jobpilot:jobpilot@localhost:5432/jobpilot"
    test_database_url: str = "postgresql+psycopg://postgres:test@localhost:5433/jobpilot_test"  # ใช้ตอนรัน pytest เท่านั้น
    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()