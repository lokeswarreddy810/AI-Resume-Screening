from datetime import (
    datetime,
    timedelta,
    timezone
)

from typing import Optional

from jose import (
    jwt,
    JWTError,
    ExpiredSignatureError
)

from app.core.config import settings

from app.exceptions.custom_exceptions import (
    InvalidCredentialsException
)


SECRET_KEY = settings.SECRET_KEY
ALGORITHM = settings.ALGORITHM


def create_access_token(
    data: dict,
    expires_delta: Optional[timedelta] = None
) -> str:

    to_encode = data.copy()

    if expires_delta:

        expire = datetime.now(
            timezone.utc
        ) + expires_delta

    else:

        expire = datetime.now(
            timezone.utc
        ) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

    to_encode.update(
        {
            "exp": expire
        }
    )

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt


def decode_access_token(
    token: str
) -> dict:

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except ExpiredSignatureError:

        raise InvalidCredentialsException(
            "Access token has expired."
        )

    except JWTError:

        raise InvalidCredentialsException(
            "Invalid access token."
        )


def verify_token(
    token: str
):

    return decode_access_token(
        token
    )