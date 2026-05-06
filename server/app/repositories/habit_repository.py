from datetime import date

from app.db.models import Habit, HabitCheckin
from app.repositories.core import Repository


class HabitRepository(Repository):
    def list(self, user_id: int) -> list[Habit]:
        return self.db.query(Habit).filter(Habit.user_id == user_id, Habit.active.is_(True)).all()

    def create(self, user_id: int, payload: dict) -> Habit:
        habit = Habit(user_id=user_id, **payload)
        self.db.add(habit)
        self.db.commit()
        self.db.refresh(habit)
        return habit

    def checkin(self, habit_id: int) -> HabitCheckin:
        today = date.today()
        existing = (
            self.db.query(HabitCheckin)
            .filter(HabitCheckin.habit_id == habit_id, HabitCheckin.checkin_date == today)
            .first()
        )
        if existing:
            return existing
        checkin = HabitCheckin(habit_id=habit_id, checkin_date=today)
        self.db.add(checkin)
        self.db.commit()
        self.db.refresh(checkin)
        return checkin

    def streak_days(self, user_id: int) -> int:
        count = (
            self.db.query(HabitCheckin)
            .join(Habit, Habit.id == HabitCheckin.habit_id)
            .filter(Habit.user_id == user_id)
            .count()
        )
        return count
