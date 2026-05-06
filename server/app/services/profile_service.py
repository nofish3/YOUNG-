from sqlalchemy.orm import Session

from app.repositories.habit_repository import HabitRepository
from app.repositories.user_repository import UserRepository


class ProfileService:
    async def me(self, db: Session, user_id: int) -> dict:
        user = UserRepository(db).get_or_create_default(user_id)
        return {"id": user.id, "nickname": user.nickname, "goal": user.goal, "avatar": user.avatar}

    async def update(self, db: Session, user_id: int, payload: dict) -> dict:
        user = UserRepository(db).update_profile(user_id, payload)
        return {"id": user.id, "nickname": user.nickname, "goal": user.goal, "avatar": user.avatar}

    async def weekly_trend(self, db: Session, user_id: int) -> dict:
        streak = HabitRepository(db).streak_days(user_id)
        return {
            "sleep_hours": 7.0,
            "diet": "良好",
            "exercise_times": max(1, min(7, streak)),
            "mood": "稳定",
        }


profile_service = ProfileService()
