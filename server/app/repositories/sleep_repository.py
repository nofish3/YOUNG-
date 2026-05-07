from datetime import date

from app.db.models import SleepRecord
from app.repositories.core import Repository


class SleepRepository(Repository):
    def create(self, user_id: int, payload: dict) -> SleepRecord:
        clean_payload = dict(payload)
        if isinstance(clean_payload.get("date"), str):
            clean_payload["date"] = date.fromisoformat(clean_payload["date"])
        # SleepRecord table does not store free-text remark yet.
        clean_payload.pop("remark", None)
        record = SleepRecord(user_id=user_id, **clean_payload)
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
