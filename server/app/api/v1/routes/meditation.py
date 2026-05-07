from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.api.deps import get_current_user_id
from app.schemas.common import ApiResponse
from app.services.meditation_service import meditation_service

router = APIRouter()


class SessionRequest(BaseModel):
    scene: str
    duration_minutes: int | None = None
    duration: int | None = None

    def resolved_duration(self) -> int:
        return self.duration_minutes if self.duration_minutes is not None else (self.duration or 10)


@router.get("/scenes", response_model=ApiResponse[list[dict]])
async def scenes(user_id: int = Depends(get_current_user_id)) -> ApiResponse[list[dict]]:
    _ = user_id
    return ApiResponse.success(data=await meditation_service.list_scenes())


@router.post("/session/start", response_model=ApiResponse[dict])
async def start_session(
    payload: SessionRequest,
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await meditation_service.start_session(user_id=user_id, scene=payload.scene, duration_minutes=payload.resolved_duration())
    return ApiResponse.success(data=data)


@router.post("/session/end", response_model=ApiResponse[dict])
async def end_session(
    payload: SessionRequest,
    user_id: int = Depends(get_current_user_id),
) -> ApiResponse[dict]:
    data = await meditation_service.end_session(user_id=user_id, scene=payload.scene, duration_minutes=payload.resolved_duration())
    return ApiResponse.success(data=data)
