from sqlalchemy.orm import Session

from app.models.user import User
from app.modules.auth.schemas import UserRegister


class AuthRepository:

    @staticmethod
    def get_user_by_email(
        db: Session,
        email: str
    ) -> User | None:

        return (
            db.query(User)
            .filter(User.email == email)
            .first()
        )

    @staticmethod
    def get_user_by_id(
        db: Session,
        user_id: int
    ) -> User | None:

        return (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

    @staticmethod
    def create_user(
        db: Session,
        user: UserRegister,
        hashed_password: str
    ) -> User:

        db_user = User(
            full_name=user.full_name,
            email=user.email,
            password=hashed_password,
            role=user.role,
            is_active=True
        )

        db.add(db_user)

        db.commit()

        db.refresh(db_user)

        return db_user