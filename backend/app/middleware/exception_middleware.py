from fastapi import Request
from fastapi.responses import JSONResponse

from app.core.logger import logger


class ExceptionMiddleware:

    def __init__(
        self,
        app
    ):
        self.app = app

    async def __call__(
        self,
        scope,
        receive,
        send
    ):

        if scope["type"] != "http":

            await self.app(
                scope,
                receive,
                send
            )

            return

        request = Request(
            scope,
            receive=receive
        )

        async def send_wrapper(message):
            await send(message)

        try:

            await self.app(
                scope,
                receive,
                send_wrapper
            )

        except Exception as e:

            logger.exception(str(e))

            response = JSONResponse(

                status_code=500,

                content={

                    "success": False,

                    "status_code": 500,

                    "message": "Internal Server Error"

                }

            )

            await response(
                scope,
                receive,
                send
            )