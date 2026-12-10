from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg://jobpilot:jobpilot@localhost:5432/jobpilot"
    test_database_url: str = "postgresql+psycopg://postgres:test@localhost:5433/jobpilot_test"  # ใช้ตอนรัน pytest เท่านั้น
    secret_key: str
    access_token_expire_minutes: int = 60 * 24
    cookie_secure: bool = False
    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()