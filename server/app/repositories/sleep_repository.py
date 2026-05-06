from datetime import date

from app.db.models import SleepRecord
from app.repositories.core import Repository


class SleepRepository(Repository):
    def create(self, user_id: int, payload: dict) -> SleepRecord:
        if isinstance(payload.get("date"), str):
            payload["date"] = date.fromisoformat(payload["date"])
        record = SleepRecord(user_id=user_id, **payload)
        self.db.add(record)
        self.db.commit()
        self.db.refresh(record)
        return record

    def latest(self, user_id: int) -> SleepRecord | None:
        return (
            self.db.query(SleepRecord)
            .filter(SleepRecord.user_id == user_id)
            .order_by(SleepRecord.created_at.desc())
            .first()
        )
