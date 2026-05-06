from pydantic import BaseModel
from fastapi import APIRouter

from app.schemas.common import ApiResponse

router = APIRouter()


class SessionRequest(BaseModel):
    scene: str
    duration_minutes: int


@router.get("/scenes", response_model=ApiResponse[list[dict]])
async def scenes() -> ApiResponse[list[dict]]:
    return ApiResponse.success(
        data=[
            {"id": "forest", "name": "森林"},
            {"id": "beach", "name": "海边"},
            {"id": "night", "name": "夜晚星空"},
        ]
    )


@router.post("/session/start", response_model=ApiResponse[dict])
async def start_session(payload: SessionRequest) -> ApiResponse[dict]:
    return ApiResponse.success(data={"started": True, **payload.model_dump()})


@router.post("/session/end", response_model=ApiResponse[dict])
async def end_session(payload: SessionRequest) -> ApiResponse[dict]:
    return ApiResponse.success(data={"ended": True, **payload.model_dump()})
