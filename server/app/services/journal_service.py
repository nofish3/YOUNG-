from sqlalchemy.orm import Session

from app.llm.gateway import llm_gateway
from app.repositories.journal_repository import JournalRepository


class JournalService:
    async def create_entry(self, db: Session, user_id: int, payload: dict) -> dict:
        row = JournalRepository(db).create(user_id, payload)
        return {"id": row.id, "saved": True, "mood": row.mood, "content": row.content, "tags": row.tags}

    async def list_entries(self, db: Session, user_id: int) -> list[dict]:
        rows = JournalRepository(db).list(user_id)
        return [{"id": row.id, "mood": row.mood, "content": row.content, "tags": row.tags} for row in rows]

    async def generate_insight(self, payload: dict) -> dict:
        return await llm_gateway.generate("journal_insight", payload)


journal_service = JournalService()
