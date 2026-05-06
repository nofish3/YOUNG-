from fastapi import APIRouter

from app.api.v1.routes import auth, dashboard, habit, health_report, journal, medical, meditation, profile, sleep

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["认证"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["首页"])
api_router.include_router(medical.router, prefix="/ai", tags=["医知问答"])
api_router.include_router(health_report.router, prefix="/reports", tags=["养生小报童"])
api_router.include_router(sleep.router, prefix="/sleep", tags=["安眠小侦探"])
api_router.include_router(habit.router, prefix="/habits", tags=["打卡小星球"])
api_router.include_router(meditation.router, prefix="/meditation", tags=["梦乡导航员"])
api_router.include_router(journal.router, prefix="/journal", tags=["日记小阁楼"])
api_router.include_router(profile.router, prefix="/users", tags=["我的"])
