from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.api.deps import get_current_user_id, get_db_session
from app.schemas.common import ApiResponse
from app.services.journal_service import journal_service

router = APIRouter()


class JournalEntryRequest(BaseModel):
    mood: str
    content: str
    tags: list[str] = []


@router.post("/entries", response_model=ApiResponse[dict])
async def create_entry(
    payload: JournalEntryRequest,
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await journal_service.create_entry(db=db, user_id=user_id, payload=payload.model_dump())
    return ApiResponse.success(data=data)


@router.get("/entries", response_model=ApiResponse[list[dict]])
async def list_entries(
    db: Session = Depends(get_db_session),
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[list[dict]]:
    data = await journal_service.list_entries(db=db, user_id=user_id)
    return ApiResponse.success(data=data)


@router.post("/insight-generate", response_model=ApiResponse[dict])
async def insight_generate(payload: JournalEntryRequest) -> ApiResponse[dict]:
    data = await journal_service.generate_insight(payload.model_dump())
    return ApiResponse.success(data=data)
