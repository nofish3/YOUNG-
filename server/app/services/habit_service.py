from sqlalchemy.orm import Session

from app.repositories.habit_repository import HabitRepository


class HabitService:
    async def list_habits(self, db: Session, user_id: int) -> list[dict]:
        rows = HabitRepository(db).list(user_id)
        return [
            {
                "id": row.id,
                "name": row.name,
                "progress": f"{len(row.checkins)}/7",
                "checked": len(row.checkins) > 0,
            }
            for row in rows
        ]

    async def create_habit(self, db: Session, user_id: int, payload: dict) -> dict:
        row = HabitRepository(db).create(user_id, payload)
        return {"id": row.id, "name": row.name, "target": row.target}

    async def checkin(self, db: Session, habit_id: int) -> dict:
        row = HabitRepository(db).checkin(habit_id)
        return {"habit_id": row.habit_id, "checked": True, "checkin_date": str(row.checkin_date)}

    async def checkin_all(self, db: Session, user_id: int) -> dict:
        habits = HabitRepository(db).list(user_id)
        checked_ids: list[int] = []
        for habit in habits:
            row = HabitRepository(db).checkin(habit.id)
            checked_ids.append(row.habit_id)
        return {"checked_count": len(checked_ids), "habit_ids": checked_ids}

    async def stats(self, db: Session, user_id: int) -> dict:
        streak = HabitRepository(db).streak_days(user_id)
        return {"streak_days": streak, "weekly_badges": max(1, streak // 3)}


habit_service = HabitService()
