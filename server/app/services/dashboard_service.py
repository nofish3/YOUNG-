from datetime import date
from sqlalchemy.orm import Session

from app.repositories.sleep_repository import SleepRepository


class DashboardService:
    async def get_home_summary(self, db: Session, user_id: int) -> dict:
        latest_sleep = SleepRepository(db).latest(user_id)
        sleep_hours = 7.0
        if latest_sleep:
            try:
                bh, bm = map(int, latest_sleep.bedtime.split(":"))
                wh, wm = map(int, latest_sleep.wakeup_time.split(":"))
                sleep_hours = round(((wh * 60 + wm) - (bh * 60 + bm)) % (24 * 60) / 60, 1)
            except Exception:
                sleep_hours = 7.0
        return {
            "date": date.today().isoformat(),
            "greeting": "今天也要好好照顾自己哦",
            "today_recommendations": ["清淡饮食", "早睡", "轻运动"],
            "quick_stats": {"sleep_hours": sleep_hours, "exercise_count": 3, "mood": "稳定"},
        }


dashboard_service = DashboardService()
