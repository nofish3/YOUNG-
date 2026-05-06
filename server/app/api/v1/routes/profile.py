from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.profile_service import profile_service

router = APIRouter()


class UserProfileUpdateRequest(BaseModel):
    nickname: str | None = None
    goal: str | None = None


@router.get("/me", response_model=ApiResponse[dict])
async def me(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    return ApiResponse.success(data=await profile_service.me(db=db, user_id=user_id))


@router.patch("/me", response_model=ApiResponse[dict])
async def update_me(
    payload: UserProfileUpdateRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await profile_service.update(db=db, user_id=user_id, payload=payload.model_dump(exclude_none=True))
    return ApiResponse.success(data=data)


@router.get("/weekly-trend", response_model=ApiResponse[dict])
async def weekly_trend(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    return ApiResponse.success(data=await profile_service.weekly_trend(db=db, user_id=user_id))
