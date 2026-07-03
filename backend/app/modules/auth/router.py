from fastapi import (
    APIRouter,
    Depends,
    status
)

from fastapi.security import OAuth2PasswordRequestForm

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.modules.auth.schemas import (
    UserRegister,
    RegisterResponse,
    TokenResponse,
    UserResponse,
    ChangePasswordRequest
)

from app.modules.auth.service import AuthService

from app.modules.auth.dependencies import (
    get_current_user
)

from app.models.user import User


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=RegisterResponse,
    status_code=status.HTTP_201_CREATED
)
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    return AuthService.register(
        db=db,
        user=user
    )


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK
)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    return AuthService.login(
        db=db,
        email=form_data.username,
        password=form_data.password
    )


@router.get(
    "/me",
    response_model=UserResponse,
    status_code=status.HTTP_200_OK
)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):

    return current_user


@router.put(
    "/change-password",
    status_code=status.HTTP_200_OK
)
def change_password(

    request: ChangePasswordRequest,

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    return AuthService.change_password(

        db=db,

        current_user=current_user,

        current_password=request.current_password,

        new_password=request.new_password

    )