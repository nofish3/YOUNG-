from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = Field(default="dev")
    app_name: str = Field(default="YOUNG API")
    secret_key: str = Field(default="change-me-in-production")
    jwt_algorithm: str = Field(default="HS256")
    access_token_expire_minutes: int = Field(default=60)
    refresh_token_expire_minutes: int = Field(default=60 * 24 * 7)

    database_url: str = Field(default="sqlite:///./young_dev.db")
    cors_origins: list[str] = Field(default=["http://127.0.0.1:5173", "http://localhost:5173"])

    llm_provider: str = Field(default="mock")
    llm_base_url: str = Field(default="")
    llm_api_key: str = Field(default="")
    llm_model: str = Field(default="mock-model")
    llm_timeout_seconds: int = Field(default=30)
    llm_temperature: float = Field(default=0.4)


settings = Settings()
