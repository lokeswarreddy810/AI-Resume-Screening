from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Query,
    status
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.modules.auth.dependencies import require_hr

from app.models.user import User

from app.modules.candidate.schemas import (
    CandidateResponse,
    CandidateDeleteResponse,
    CandidateUpdate,SemanticSearchRequest,
    SemanticSearchResponse
)

from app.modules.candidate.service import CandidateService


router = APIRouter(
    prefix="/candidates",
    tags=["Candidates"]
)


@router.post(
    "/upload",
    response_model=CandidateResponse,
    status_code=status.HTTP_201_CREATED
)
def upload_candidate(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.upload_resume(
        db=db,
        file=file
    )


@router.get(
    "",
    response_model=list[CandidateResponse]
)
def get_candidates(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.get_all_candidates(
        db,
        skip,
        limit
    )


@router.get(
    "/{candidate_id}",
    response_model=CandidateResponse
)
def get_candidate(
    candidate_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.get_candidate(
        db,
        candidate_id
    )


@router.put(
    "/{candidate_id}",
    response_model=CandidateResponse
)
def update_candidate(
    candidate_id: int,
    candidate: CandidateUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.update_candidate(
        db=db,
        candidate_id=candidate_id,
        data=candidate
    )


@router.delete(
    "/{candidate_id}",
    response_model=CandidateDeleteResponse
)
def delete_candidate(
    candidate_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.delete_candidate(
        db,
        candidate_id
    )


@router.get("/search")
def search_candidates(
    keyword: str = Query(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.search_candidates(
        db,
        keyword
    )


@router.get("/search/skill")
def search_by_skill(
    skill: str = Query(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.search_by_skill(
        db,
        skill
    )


@router.get("/search/experience")
def search_by_experience(
    experience: int = Query(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.search_by_experience(
        db,
        experience
    )

@router.post(
    "/semantic-search",
    response_model=SemanticSearchResponse
)
def semantic_search(
    request: SemanticSearchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_hr)
):

    return CandidateService.semantic_search(
        db=db,
        request=request
    )