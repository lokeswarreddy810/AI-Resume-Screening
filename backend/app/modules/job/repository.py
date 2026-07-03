from sqlalchemy.orm import Session

from app.models.job import Job


class JobRepository:

    @staticmethod
    def create(
        db: Session,
        job: Job
    ):
        db.add(job)
        db.commit()
        db.refresh(job)
        return job

    @staticmethod
    def get_all(db: Session):
        return db.query(Job).all()

    @staticmethod
    def get_by_id(
        db: Session,
        job_id: int
    ):
        return (
            db.query(Job)
            .filter(Job.id == job_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        job: Job
    ):
        db.commit()
        db.refresh(job)
        return job

    @staticmethod
    def delete(
        db: Session,
        job: Job
    ):
        db.delete(job)
        db.commit()