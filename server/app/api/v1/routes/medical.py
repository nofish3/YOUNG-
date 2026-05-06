from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.medical_service import medical_service

router = APIRouter()


class MedicalQARequest(BaseModel):
    question: str


@router.post("/medical-qa", response_model=ApiResponse[dict])
async def medical_qa(
    payload: MedicalQARequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await medical_service.ask(db=db, user_id=user_id, question=payload.question)
    return ApiResponse.success(data=data)
