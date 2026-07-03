from fastapi import (
    Depends,
    HTTPException,
    status
)

from fastapi.security import OAuth2PasswordBearer

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user import User
from app.security.jwt import decode_access_token


oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/auth/login"
)


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials.",
        headers={
            "WWW-Authenticate": "Bearer"
        }
    )

    try:

        print("\n========== AUTH ==========")
        print("Received Token:")
        print(token)

        payload = decode_access_token(token)

        print("Decoded Payload:")
        print(payload)

        user_id = payload.get("sub")

        print("User ID:", user_id)

        if user_id is None:

            print("User ID missing inside token")

            raise credentials_exception

        user = (

            db.query(User)

            .filter(
                User.id == int(user_id)
            )

            .first()

        )

        print("Database User:")
        print(user)

        if user is None:

            print("User not found in database")

            raise credentials_exception

        print("Authentication Successful")

        return user

    except Exception as e:

        print("Authentication Exception:")
        print(str(e))

        raise credentials_exception


def get_current_active_user(
    current_user: User = Depends(
        get_current_user
    )
):

    if not current_user.is_active:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive user."
        )

    return current_user


def require_admin(
    current_user: User = Depends(
        get_current_active_user
    )
):

    if current_user.role.value != "ADMIN":

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required."
        )

    return current_user


def require_hr(
    current_user: User = Depends(
        get_current_active_user
    )
):

    if current_user.role.value not in [

        "ADMIN",

        "HR"

    ]:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="HR access required."
        )

    return current_user