from fastapi import (
    APIRouter,
    Depends,
    status
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.models.user import User

from app.modules.auth.dependencies import require_hr

from app.modules.job.schemas import (
    JobCreate,
    JobUpdate,
    JobResponse,
    JobDeleteResponse
)

from app.modules.job.service import JobService


router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


@router.post(
    "",
    response_model=JobResponse,
    status_code=status.HTTP_201_CREATED
)
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return JobService.create_job(
        db,
        job
    )


@router.get(
    "",
    response_model=list[JobResponse]
)
def get_jobs(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return JobService.get_all_jobs(
        db
    )


@router.get(
    "/{job_id}",
    response_model=JobResponse
)
def get_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return JobService.get_job(
        db,
        job_id
    )


@router.put(
    "/{job_id}",
    response_model=JobResponse
)
def update_job(
    job_id: int,
    job: JobUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return JobService.update_job(
        db,
        job_id,
        job
    )


@router.delete(
    "/{job_id}",
    response_model=JobDeleteResponse
)
def delete_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return JobService.delete_job(
        db,
        job_id
    )