import logging
import time
import uuid

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from app.db import models
from app.db.session import engine
from app.schemas.common import ApiResponse, error_response

setup_logging()
logger = logging.getLogger(__name__)

app = FastAPI(
    title="YOUNG生派 API",
    version="0.1.0",
    description="YOUNG生派后端服务（FastAPI + 国产模型网关）",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/healthz", response_model=ApiResponse[dict])
async def healthz() -> ApiResponse[dict]:
    return ApiResponse.success(data={"status": "ok"})


@app.middleware("http")
async def request_context_middleware(request: Request, call_next):
    request_id = str(uuid.uuid4())
    request.state.request_id = request_id
    start = time.perf_counter()
    response = await call_next(request)
    cost_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Request-Id"] = request_id
    logger.info(
        "request",
        extra={
            "request_id": request_id,
            "path": request.url.path,
            "method": request.method,
            "status_code": response.status_code,
            "latency_ms": round(cost_ms, 2),
        },
    )
    return response


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.exception("unhandled_error", extra={"request_id": getattr(request.state, "request_id", "-")})
    body = error_response(
        message="服务繁忙，请稍后重试",
        request_id=getattr(request.state, "request_id", "-"),
    )
    return JSONResponse(status_code=500, content=body.model_dump())


app.include_router(api_router, prefix="/api/v1")


@app.on_event("startup")
async def startup() -> None:
    models.Base.metadata.create_all(bind=engine)
