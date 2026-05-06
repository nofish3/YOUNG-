from sqlalchemy.orm import Session

from app.repositories.habit_repository import HabitRepository
from app.repositories.journal_repository import JournalRepository
from app.repositories.user_repository import UserRepository

_user_settings_store: dict[int, dict] = {}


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

    async def history_summary(self, db: Session, user_id: int) -> dict:
        journal_rows = JournalRepository(db).list(user_id)
        total_journal = len(journal_rows)
        latest_mood = journal_rows[0].mood if journal_rows else "暂无"
        streak = HabitRepository(db).streak_days(user_id)
        return {
            "total_journal": total_journal,
            "latest_mood": latest_mood,
            "streak_days": streak,
            "total_checkins": streak,
        }

    async def get_settings(self, user_id: int) -> dict:
        settings = _user_settings_store.get(user_id)
        if not settings:
            settings = {"notify_enabled": True}
            _user_settings_store[user_id] = settings
        return settings

    async def update_settings(self, user_id: int, payload: dict) -> dict:
        current = await self.get_settings(user_id)
        current.update(payload)
        _user_settings_store[user_id] = current
        return current


profile_service = ProfileService()
