from fastapi import (
    APIRouter,
    Depends,
    BackgroundTasks,
    status
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.models.user import User

from app.modules.auth.dependencies import require_hr

from app.modules.ai.schemas import (
    EvaluationRequest,
    EvaluationListItem,
    EvaluationDetailsResponse
)

from app.modules.ai.service import AIService

from app.background.tasks import run_ai_evaluation


router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


@router.post(
    "/evaluate",
    status_code=status.HTTP_202_ACCEPTED
)
def evaluate_resume(

    request: EvaluationRequest,

    background_tasks: BackgroundTasks,

    db: Session = Depends(get_db),

    current_user: User = Depends(require_hr)

):

    background_tasks.add_task(

        run_ai_evaluation,

        request.candidate_id,

        request.job_id

    )

    return {

        "success": True,

        "message": "AI evaluation started."

    }


@router.get(
    "/evaluations",
    response_model=list[EvaluationListItem]
)
def get_evaluations(

    db: Session = Depends(get_db),

    current_user: User = Depends(require_hr)

):

    return AIService.get_all_evaluations(db)


@router.get(
    "/evaluations/{evaluation_id}",
    response_model=EvaluationDetailsResponse
)
def get_evaluation(

    evaluation_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(require_hr)

):

    return AIService.get_evaluation(

        db,

        evaluation_id

    )