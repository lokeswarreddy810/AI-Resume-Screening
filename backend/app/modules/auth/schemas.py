from datetime import datetime
from typing import Optional

from pydantic import (
    BaseModel,
    EmailStr,
    ConfigDict
)

from app.enums.user_role import UserRole


class UserRegister(BaseModel):

    full_name: str

    email: EmailStr

    password: str

    role: UserRole


class UserLogin(BaseModel):

    email: EmailStr

    password: str

class ChangePasswordRequest(BaseModel):

    current_password: str

    new_password: str


class TokenPayload(BaseModel):

    sub: str

    role: UserRole

    exp: Optional[int] = None


class UserResponse(BaseModel):

    id: int

    full_name: str

    email: EmailStr

    role: UserRole

    is_active: bool

    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


class RegisterResponse(BaseModel):

    message: str

    user: UserResponse


class TokenResponse(BaseModel):

    access_token: str

    token_type: str

    user: UserResponse