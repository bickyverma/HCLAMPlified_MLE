from pydantic_settings import BaseSettings, SettingsConfigDict

# openai_api_key: str = ""
# jwt_secret_key: str



class Settings(BaseSettings):
    app_name: str = "PathFinder API"
    app_version: str = "1.0.0"
    environment: str = "development"

    database_url: str = "sqlite:///./pathfinder.db"

    openai_api_key: str = ""
    jwt_secret_key: str

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()