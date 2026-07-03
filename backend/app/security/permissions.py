from fastapi import HTTPException, status

from app.enums.user_role import UserRole


def require_role(
    current_user,
    allowed_roles: list[UserRole]
):
    """
    Role Based Authorization
    """

    if current_user.role not in allowed_roles:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Permission denied."
        )