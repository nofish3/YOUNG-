from __future__ import annotations

from datetime import datetime, timezone


class MeditationService:
    def __init__(self) -> None:
        self._active_sessions: dict[int, dict] = {}

    async def list_scenes(self) -> list[dict]:
        return [
            {"id": "forest", "name": "森林", "description": "宁静自然，舒缓放松"},
            {"id": "beach", "name": "海边", "description": "海浪轻拍，放松身心"},
            {"id": "night", "name": "夜晚星空", "description": "星空静谧，安心入睡"},
        ]

    async def start_session(self, user_id: int, scene: str, duration_minutes: int) -> dict:
        session = {
            "user_id": user_id,
            "scene": scene,
            "duration_minutes": duration_minutes,
            "started_at": datetime.now(timezone.utc).isoformat(),
        }
        self._active_sessions[user_id] = session
        return {"started": True, **session}

    async def end_session(self, user_id: int, scene: str, duration_minutes: int) -> dict:
        started = self._active_sessions.pop(user_id, None)
        return {
            "ended": True,
            "scene": scene,
            "duration_minutes": duration_minutes,
            "started_at": started.get("started_at") if started else None,
            "ended_at": datetime.now(timezone.utc).isoformat(),
        }


meditation_service = MeditationService()
