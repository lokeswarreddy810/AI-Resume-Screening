from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.models.candidate import Candidate


class CandidateRepository:

    @staticmethod
    def create(
        db: Session,
        candidate: Candidate
    ):

        db.add(candidate)

        db.commit()

        db.refresh(candidate)

        return candidate

    @staticmethod
    def get_all(
        db: Session,
        skip: int = 0,
        limit: int = 100
    ):

        return (
            db.query(Candidate)
            .offset(skip)
            .limit(limit)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        candidate_id: int
    ):

        return (
            db.query(Candidate)
            .filter(
                Candidate.id == candidate_id
            )
            .first()
        )

    @staticmethod
    def get_by_email(
        db: Session,
        email: str
    ):

        return (
            db.query(Candidate)
            .filter(
                Candidate.email == email
            )
            .first()
        )

    @staticmethod
    def search_by_skill(
        db: Session,
        skill: str
    ):

        return (
            db.query(Candidate)
            .filter(
                Candidate.skills.ilike(f"%{skill}%")
            )
            .all()
        )

    @staticmethod
    def search_by_experience(
        db: Session,
        experience: int
    ):

        return (
            db.query(Candidate)
            .filter(
                Candidate.total_experience >= experience
            )
            .all()
        )

    @staticmethod
    def search(
        db: Session,
        keyword: str
    ):

        return (
            db.query(Candidate)
            .filter(
                or_(
                    Candidate.full_name.ilike(f"%{keyword}%"),
                    Candidate.email.ilike(f"%{keyword}%"),
                    Candidate.skills.ilike(f"%{keyword}%"),
                    Candidate.education.ilike(f"%{keyword}%")
                )
            )
            .all()
        )

    @staticmethod
    def update(
        db: Session,
        candidate: Candidate
    ):

        db.commit()

        db.refresh(candidate)

        return candidate

    @staticmethod
    def delete(
        db: Session,
        candidate: Candidate
    ):

        db.delete(candidate)

        db.commit()

    @staticmethod
    def count(
        db: Session
    ):

        return db.query(Candidate).count()
    
    @staticmethod
    def get_candidates_with_embeddings(db: Session):

        return (

            db.query(Candidate)

            .filter(
                Candidate.embedding_path.isnot(None)
            )

            .all()

        )