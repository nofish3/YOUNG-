from app.db.models import JournalEntry
from app.repositories.core import Repository


class JournalRepository(Repository):
    def create(self, user_id: int, payload: dict) -> JournalEntry:
        entry = JournalEntry(user_id=user_id, **payload)
        self.db.add(entry)
        self.db.commit()
        self.db.refresh(entry)
        return entry

    def list(self, user_id: int) -> list[JournalEntry]:
        return (
            self.db.query(JournalEntry)
            .filter(JournalEntry.user_id == user_id)
            .order_by(JournalEntry.created_at.desc())
            .all()
        )
