from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.modules.auth.router import router as auth_router
from app.modules.candidate.router import router as candidate_router
from app.modules.job.router import router as job_router
from app.modules.ai.router import router as ai_router
from app.modules.analytics.router import router as analytics_router

from app.exceptions.handlers import register_exception_handlers

from app.middleware.logging_middleware import LoggingMiddleware
from app.middleware.exception_middleware import ExceptionMiddleware
from app.middleware.request_id_middleware import RequestIDMiddleware
from app.middleware.rate_limit import RateLimitMiddleware

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.add_middleware(LoggingMiddleware)

app.add_middleware(ExceptionMiddleware)

app.add_middleware(RequestIDMiddleware)

app.add_middleware(RateLimitMiddleware)

register_exception_handlers(app)


app.include_router(auth_router)

app.include_router(candidate_router)

app.include_router(job_router)

app.include_router(ai_router)

app.include_router(analytics_router)

@app.get("/")
def root():

    return {
        "success": True,
        "message": "AI Resume Screening API"
    }