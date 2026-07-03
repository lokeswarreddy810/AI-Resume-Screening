from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.job import Job
from app.modules.job.repository import JobRepository
from app.modules.job.schemas import JobCreate, JobUpdate


class JobService:

    @staticmethod
    def create_job(
        db: Session,
        job_data: JobCreate,
        created_by: int = 1
    ):

        job = Job(
            title=job_data.title,
            required_skills=job_data.required_skills,
            experience_required=job_data.experience_required,
            location=job_data.location,
            employment_type=job_data.employment_type,
            description=job_data.description,
            created_by=created_by
        )

        return JobRepository.create(
            db,
            job
        )

    @staticmethod
    def get_all_jobs(
        db: Session
    ):
        return JobRepository.get_all(db)

    @staticmethod
    def get_job(
        db: Session,
        job_id: int
    ):

        job = JobRepository.get_by_id(
            db,
            job_id
        )

        if not job:
            raise HTTPException(
                status_code=404,
                detail="Job not found."
            )

        return job

    @staticmethod
    def update_job(
        db: Session,
        job_id: int,
        job_data: JobUpdate
    ):

        job = JobRepository.get_by_id(
            db,
            job_id
        )

        if not job:
            raise HTTPException(
                status_code=404,
                detail="Job not found."
            )

        job.title = job_data.title
        job.required_skills = job_data.required_skills
        job.experience_required = job_data.experience_required
        job.location = job_data.location
        job.employment_type = job_data.employment_type
        job.description = job_data.description

        return JobRepository.update(
            db,
            job
        )

    @staticmethod
    def delete_job(
        db: Session,
        job_id: int
    ):

        job = JobRepository.get_by_id(
            db,
            job_id
        )

        if not job:
            raise HTTPException(
                status_code=404,
                detail="Job not found."
            )

        JobRepository.delete(
            db,
            job
        )

        return {
            "success": True,
            "message": "Job deleted successfully."
        }