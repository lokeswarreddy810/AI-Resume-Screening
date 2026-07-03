from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.models.user import User

from app.modules.auth.dependencies import require_admin

from app.modules.analytics.schemas import (
    DashboardResponse,
    RecentEvaluation,
    SkillCount,
    MatchScoreDistribution
)

from app.modules.analytics.service import AnalyticsService


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get(
    "/dashboard",
    response_model=DashboardResponse
)
def dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):

    return AnalyticsService.get_dashboard(db)


@router.get(
    "/recent-evaluations",
    response_model=list[RecentEvaluation]
)
def recent_evaluations(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):

    return AnalyticsService.get_recent_evaluations(db)


@router.get(
    "/top-skills",
    response_model=list[SkillCount]
)
def top_skills(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):

    return AnalyticsService.get_top_skills(db)


@router.get(
    "/match-score-distribution",
    response_model=list[MatchScoreDistribution]
)
def match_score_distribution(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):

    return AnalyticsService.get_match_score_distribution(db)