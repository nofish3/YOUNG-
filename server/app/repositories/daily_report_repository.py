from app.db.models import DailyReport
from app.repositories.core import Repository


class DailyReportRepository(Repository):
    def create(self, user_id: int, score: int, status_summary: str, cards: dict) -> DailyReport:
        report = DailyReport(user_id=user_id, score=score, status_summary=status_summary, cards=cards)
        self.db.add(report)
        self.db.commit()
        self.db.refresh(report)
        return report

    def latest(self, user_id: int) -> DailyReport | None:
        return (
            self.db.query(DailyReport)
            .filter(DailyReport.user_id == user_id)
            .order_by(DailyReport.created_at.desc())
            .first()
        )
