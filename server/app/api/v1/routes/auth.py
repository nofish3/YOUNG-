from fastapi import APIRouter
from pydantic import BaseModel

from app.schemas.common import ApiResponse, error_response
from app.services.auth_service import auth_service

router = APIRouter()


class LoginRequest(BaseModel):
    nickname: str | None = "Young养生星人"


class RefreshRequest(BaseModel):
    refresh_token: str


@router.post("/login", response_model=ApiResponse[dict])
async def login(payload: LoginRequest) -> ApiResponse[dict]:
    data = await auth_service.login_mock(payload.nickname or "Young养生星人")
    return ApiResponse.success(data=data)


@router.post("/refresh", response_model=ApiResponse[dict])
async def refresh(payload: RefreshRequest) -> ApiResponse[dict]:
    data = await auth_service.refresh_token(payload.refresh_token)
    if not data:
        return error_response("刷新令牌无效", code=401)
    return ApiResponse.success(data=data)
