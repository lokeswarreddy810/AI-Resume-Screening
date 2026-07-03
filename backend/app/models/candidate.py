from datetime import datetime

from sqlalchemy import (
    String,
    Integer,
    Text,
    DateTime,
    ForeignKey
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)

from app.database.base import Base


class Candidate(Base):
    __tablename__ = "candidates"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    full_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    email: Mapped[str] = mapped_column(
        String(150),
        unique=True,
        index=True,
        nullable=False
    )

    phone: Mapped[str] = mapped_column(
        String(20),
        nullable=True
    )

    total_experience: Mapped[int] = mapped_column(
        Integer,
        default=0
    )

    education: Mapped[str] = mapped_column(
        Text,
        nullable=True
    )

    skills: Mapped[str] = mapped_column(
        Text,
        nullable=True
    )

    resume_file: Mapped[str] = mapped_column(
        String(500),
        nullable=False
    )

    resume_text: Mapped[str] = mapped_column(
        Text,
        nullable=True
    )

    embedding_path: Mapped[str] = mapped_column(
        String(500),
        nullable=True
    )

    created_by: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    created_by_user = relationship(
        "User",
        back_populates="candidates"
    )

    evaluations = relationship(
        "Evaluation",
        back_populates="candidate",
        cascade="all, delete"
    )

    def __repr__(self):
        return f"<Candidate {self.full_name}>"