from sqlalchemy.orm import Session

from app.llm.gateway import llm_gateway
from app.repositories.daily_report_repository import DailyReportRepository


class HealthReportService:
    async def generate_daily_report(self, db: Session, user_id: int, payload: dict) -> dict:
        result = await llm_gateway.generate("daily_report", payload)
        cards = {
            "diet": result.get("diet", "清淡饮食，增加蔬果。"),
            "sleep": result.get("sleep", "建议23:00前入睡。"),
            "exercise": result.get("exercise", "轻运动20分钟。"),
            "life": result.get("life", "多喝温水，保持好心情。"),
        }
        repo = DailyReportRepository(db)
        row = repo.create(
            user_id=user_id,
            score=int(result.get("score", 86)),
            status_summary=result.get("status_summary", "状态良好，继续保持哦。"),
            cards=cards,
        )
        return {"id": row.id, "score": row.score, "status_summary": row.status_summary, "cards": row.cards}

    async def latest_daily_report(self, db: Session, user_id: int) -> dict:
        repo = DailyReportRepository(db)
        row = repo.latest(user_id)
        if row:
            return {"score": row.score, "status_summary": row.status_summary, "cards": row.cards}
        return {
            "score": 86,
            "status_summary": "状态良好，继续保持哦。",
            "cards": {
                "diet": "多吃时令蔬果，少油少盐。",
                "sleep": "建议23:00前入睡。",
                "exercise": "步行20分钟或拉伸。",
                "life": "多喝温水，保持好心情。",
            },
        }


health_report_service = HealthReportService()
