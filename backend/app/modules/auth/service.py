from datetime import timedelta

from sqlalchemy.orm import Session

from app.constants.messages import (
    USER_ALREADY_EXISTS,
    INVALID_CREDENTIALS
)

from app.exceptions.custom_exceptions import (
    UserAlreadyExistsException,
    InvalidCredentialsException
)

from app.modules.auth.repository import AuthRepository

from app.modules.auth.schemas import (
    UserRegister
)

from app.security.hashing import (
    hash_password,
    verify_password
)

from app.security.jwt import (
    create_access_token
)

from app.core.config import settings


class AuthService:

    @staticmethod
    def register(
        db: Session,
        user: UserRegister
    ):

        existing_user = AuthRepository.get_user_by_email(
            db,
            user.email
        )

        if existing_user:

            raise UserAlreadyExistsException(
                USER_ALREADY_EXISTS
            )

        hashed_password = hash_password(
            user.password
        )

        created_user = AuthRepository.create_user(
            db,
            user,
            hashed_password
        )

        return {

            "message": "User registered successfully.",

            "user": created_user

        }

    @staticmethod
    def login(
        db: Session,
        email: str,
        password: str
    ):

        user = AuthRepository.get_user_by_email(
            db,
            email
        )

        if not user:

            raise InvalidCredentialsException(
                INVALID_CREDENTIALS
            )

        if not verify_password(
            password,
            user.password
        ):

            raise InvalidCredentialsException(
                INVALID_CREDENTIALS
            )

        access_token = create_access_token(

            data={

                "sub": str(user.id),

                "email": user.email,

                "role": user.role.value

            },

            expires_delta=timedelta(
                minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
            )

        )

        return {

            "access_token": access_token,

            "token_type": "bearer",

            "user": user

        }

    @staticmethod
    def change_password(
        db: Session,
        current_user,
        current_password: str,
        new_password: str
   ):
        if not verify_password(
            current_password,
            current_user.password
       ):
            raise InvalidCredentialsException(
                "Current password is incorrect."
            )
        
        current_user.password = hash_password(
            new_password
        )

        db.commit()

        db.refresh(current_user)

        return {

            "message": "Password changed successfully."

       }

        