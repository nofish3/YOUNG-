from app.core.security import create_access_token, create_refresh_token, decode_token


class AuthService:
    async def login_mock(self, nickname: str = "Young养生星人") -> dict:
        subject = "user-1"
        return {
            "access_token": create_access_token(subject),
            "refresh_token": create_refresh_token(subject),
            "token_type": "bearer",
            "nickname": nickname,
        }

    async def refresh_token(self, refresh_token: str) -> dict | None:
        payload = decode_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            return None
        subject = payload.get("sub", "user-1")
        return {
            "access_token": create_access_token(subject),
            "refresh_token": create_refresh_token(subject),
            "token_type": "bearer",
        }


auth_service = AuthService()
