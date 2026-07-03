from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.user import User
from app.models.candidate import Candidate
from app.models.job import Job
from app.models.evaluation import Evaluation


class AnalyticsRepository:

    @staticmethod
    def total_candidates(db: Session):

        return db.query(
            func.count(Candidate.id)
        ).scalar()

    @staticmethod
    def total_jobs(db: Session):

        return db.query(
            func.count(Job.id)
        ).scalar()

    @staticmethod
    def total_evaluations(db: Session):

        return db.query(
            func.count(Evaluation.id)
        ).scalar()

    @staticmethod
    def average_match_score(db: Session):

        score = db.query(
            func.avg(Evaluation.match_score)
        ).scalar()

        return round(score or 0, 2)

    @staticmethod
    def recent_evaluations(
        db: Session,
        limit: int = 10
    ):

        return (

            db.query(Evaluation)

            .order_by(Evaluation.created_at.desc())

            .limit(limit)

            .all()

        )

    @staticmethod
    def get_all_candidates(db: Session):

        return (

            db.query(Candidate)

            .all()

        )

    @staticmethod
    def get_all_evaluations(db: Session):

        return (

            db.query(Evaluation)

            .all()

        )

    @staticmethod
    def recent_candidate_uploads(
        db: Session,
        limit: int = 10
    ):

        return (

            db.query(Candidate)

            .order_by(Candidate.created_at.desc())

            .limit(limit)

            .all()

        )

    @staticmethod
    def most_active_users(db: Session):

        return (

            db.query(

                User.full_name.label("full_name"),

                func.count(Candidate.id).label("uploads")

            )

            .outerjoin(

                Candidate,

                Candidate.created_by == User.id

            )

            .group_by(

                User.id,

                User.full_name

            )

            .order_by(

                func.count(Candidate.id).desc()

            )

            .all()

        )

    @staticmethod
    def upload_trend(db: Session):

        month = func.date_format(
            Candidate.created_at,
            "%Y-%m"
        )

        return (

            db.query(

                month.label("month"),

                func.count(
                    Candidate.id
                ).label("uploads")

            )

            .group_by(month)

            .order_by(month)

            .all()

        )
    
    @staticmethod
    def top_candidates(
        db: Session,
        limit: int = 5
    ):

        return (

            db.query(Evaluation)

            .order_by(
                Evaluation.match_score.desc()
            )

            .limit(limit)

            .all()

        )