from datetime import datetime

from pydantic import (
    BaseModel,
    EmailStr,
    ConfigDict
)


class CandidateCreate(BaseModel):

    full_name: str

    email: EmailStr

    phone: str | None = None

    skills: str | None = None

    education: str | None = None

    total_experience: int = 0

class CandidateUpdate(BaseModel):

    full_name: str

    email: EmailStr

    phone: str | None = None

    skills: str | None = None

    education: str | None = None

    total_experience: int


class CandidateResponse(BaseModel):

    id: int

    full_name: str

    email: EmailStr

    phone: str | None = None

    skills: str | None = None

    education: str | None = None

    total_experience: int

    resume_file: str

    resume_text: str | None = None

    embedding_path: str | None = None

    created_by: int

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


class CandidateListResponse(BaseModel):

    candidates: list[CandidateResponse]


class CandidateDeleteResponse(BaseModel):

    success: bool

    message: str

class SemanticSearchRequest(BaseModel):

    query: str

    top_k: int = 5


class SemanticSearchResult(BaseModel):

    id: int

    full_name: str

    email: str

    similarity: float

    skills: str

    total_experience: float


class SemanticSearchResponse(BaseModel):

    candidates: list[SemanticSearchResult]