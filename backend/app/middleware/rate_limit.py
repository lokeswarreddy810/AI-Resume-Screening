import time

from fastapi import HTTPException

from starlette.middleware.base import BaseHTTPMiddleware

from starlette.requests import Request


class RateLimitMiddleware(BaseHTTPMiddleware):

    requests = {}

    MAX_REQUESTS = 100

    WINDOW_SECONDS = 60

    async def dispatch(
        self,
        request: Request,
        call_next
    ):

        client_ip = request.client.host

        current_time = time.time()

        if client_ip not in self.requests:

            self.requests[client_ip] = []

        self.requests[client_ip] = [

            timestamp

            for timestamp in self.requests[client_ip]

            if current_time - timestamp < self.WINDOW_SECONDS

        ]

        if len(self.requests[client_ip]) >= self.MAX_REQUESTS:

            raise HTTPException(

                status_code=429,

                detail="Too many requests. Please try again later."

            )

        self.requests[client_ip].append(
            current_time
        )

        response = await call_next(
            request
        )

        return response