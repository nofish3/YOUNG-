from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.habit_service import habit_service

router = APIRouter()


class HabitCreateRequest(BaseModel):
    name: str
    target: str = "每日1次"


@router.get("", response_model=ApiResponse[list[dict]])
async def list_habits(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[list[dict]]:
    data = await habit_service.list_habits(db=db, user_id=user_id)
    return ApiResponse.success(data=data)


@router.post("", response_model=ApiResponse[dict])
async def create_habit(
    payload: HabitCreateRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await habit_service.create_habit(db=db, user_id=user_id, payload=payload.model_dump())
    return ApiResponse.success(data=data)


@router.post("/{habit_id}/checkin", response_model=ApiResponse[dict])
async def checkin(
    habit_id: int,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    _ = user_id
    data = await habit_service.checkin(db=db, habit_id=habit_id)
    return ApiResponse.success(data=data)


@router.post("/checkin-all", response_model=ApiResponse[dict])
async def checkin_all(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await habit_service.checkin_all(db=db, user_id=user_id)
    return ApiResponse.success(data=data)


@router.get("/stats", response_model=ApiResponse[dict])
async def stats(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await habit_service.stats(db=db, user_id=user_id)
    return ApiResponse.success(data=data)
