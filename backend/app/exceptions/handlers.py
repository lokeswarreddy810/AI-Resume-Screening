from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.exceptions.custom_exceptions import *


def register_exception_handlers(app: FastAPI):

    @app.exception_handler(UserAlreadyExistsException)
    async def user_exists_handler(request: Request, exc: UserAlreadyExistsException):
        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(InvalidCredentialsException)
    async def invalid_credentials_handler(request: Request, exc: InvalidCredentialsException):
        return JSONResponse(
            status_code=401,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(UnauthorizedException)
    async def unauthorized_handler(request: Request, exc: UnauthorizedException):
        return JSONResponse(
            status_code=401,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(ForbiddenException)
    async def forbidden_handler(request: Request, exc: ForbiddenException):
        return JSONResponse(
            status_code=403,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(CandidateNotFoundException)
    async def candidate_handler(request: Request, exc: CandidateNotFoundException):
        return JSONResponse(
            status_code=404,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(JobNotFoundException)
    async def job_handler(request: Request, exc: JobNotFoundException):
        return JSONResponse(
            status_code=404,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(ResumeParsingException)
    async def resume_handler(request: Request, exc: ResumeParsingException):
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": str(exc)
            }
        )

    @app.exception_handler(AIProcessingException)
    async def ai_handler(request: Request, exc: AIProcessingException):
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": str(exc)
            }
        )