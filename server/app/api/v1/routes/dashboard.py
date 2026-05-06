from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.dashboard_service import dashboard_service

router = APIRouter()


@router.get("/home-summary", response_model=ApiResponse[dict])
async def home_summary(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await dashboard_service.get_home_summary(db=db, user_id=user_id)
    return ApiResponse.success(data=data)
