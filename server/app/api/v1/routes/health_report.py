from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.health_report_service import health_report_service

router = APIRouter()


class DailyReportRequest(BaseModel):
    sleep_hours: float = 7.0
    mood: str = "稳定"
    exercise_minutes: int = 20


@router.post("/daily-generate", response_model=ApiResponse[dict])
async def daily_generate(
    payload: DailyReportRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await health_report_service.generate_daily_report(db=db, user_id=user_id, payload=payload.model_dump())
    return ApiResponse.success(data=data)


@router.get("/daily-latest", response_model=ApiResponse[dict])
async def daily_latest(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await health_report_service.latest_daily_report(db=db, user_id=user_id)
    return ApiResponse.success(data=data)
