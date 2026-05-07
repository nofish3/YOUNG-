from datetime import date

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.sleep_service import sleep_service

router = APIRouter()


class SleepRecordRequest(BaseModel):
    date: str = date.today().isoformat()
    bedtime: str
    wakeup_time: str
    wake_count: int = 0
    remark: str | None = None


@router.post("/records", response_model=ApiResponse[dict])
async def create_record(
    payload: SleepRecordRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await sleep_service.create_record(db=db, user_id=user_id, payload=payload.model_dump())
    return ApiResponse.success(data=data)


@router.post("/report-generate", response_model=ApiResponse[dict])
async def report_generate(
    payload: SleepRecordRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await sleep_service.generate_report(db=db, user_id=user_id, payload=payload.model_dump())
    return ApiResponse.success(data=data)
