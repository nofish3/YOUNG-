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
    bedtime: str | None = None
    wakeup_time: str | None = None
    sleep_time: str | None = None
    wake_time: str | None = None
    wake_count: int = 0
    remark: str | None = None
    notes: str | None = None

    def to_service_payload(self) -> dict:
        bedtime = self.bedtime or self.sleep_time or "23:30"
        wakeup_time = self.wakeup_time or self.wake_time or "07:00"
        remark = self.remark if self.remark is not None else self.notes
        return {
            "date": self.date,
            "bedtime": bedtime,
            "wakeup_time": wakeup_time,
            "wake_count": self.wake_count,
            "remark": remark,
        }


@router.post("/records", response_model=ApiResponse[dict])
async def create_record(
    payload: SleepRecordRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await sleep_service.create_record(db=db, user_id=user_id, payload=payload.to_service_payload())
    return ApiResponse.success(data=data)


@router.post("/report-generate", response_model=ApiResponse[dict])
async def report_generate(
    payload: SleepRecordRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await sleep_service.generate_report(db=db, user_id=user_id, payload=payload.to_service_payload())
    return ApiResponse.success(data=data)
