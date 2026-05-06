from sqlalchemy.orm import Session

from app.llm.gateway import llm_gateway
from app.repositories.sleep_repository import SleepRepository


class SleepService:
    async def create_record(self, db: Session, user_id: int, payload: dict) -> dict:
        repo = SleepRepository(db)
        row = repo.create(user_id=user_id, payload=payload)
        return {
            "id": row.id,
            "date": str(row.date),
            "bedtime": row.bedtime,
            "wakeup_time": row.wakeup_time,
            "wake_count": row.wake_count,
        }

    async def generate_report(self, db: Session, user_id: int, payload: dict) -> dict:
        repo = SleepRepository(db)
        latest = repo.latest(user_id)
        source = payload if payload else {
            "date": str(latest.date) if latest else "",
            "bedtime": latest.bedtime if latest else "23:30",
            "wakeup_time": latest.wakeup_time if latest else "07:00",
            "wake_count": latest.wake_count if latest else 1,
        }
        advice = await llm_gateway.generate("sleep_advice", source)
        return {
            "duration_hours": advice.get("duration_hours", 7.5),
            "score": advice.get("score", 78),
            "summary": advice.get("summary", "你的睡眠时长基本达标，建议继续保持规律作息。"),
            "tips": advice.get(
                "tips",
                [
                    "夜间醒来 1 次，建议睡前避免咖啡因和大量饮水。",
                    "可尝试将入睡时间提前 15-30 分钟。",
                    "起床后尽量接触自然光。",
                ],
            ),
            "raw": source,
        }


sleep_service = SleepService()
