from datetime import datetime

from pydantic import BaseModel


class DashboardSummary(BaseModel):

    total_candidates: int

    total_jobs: int

    total_evaluations: int

    average_match_score: float


class RecentEvaluation(BaseModel):

    candidate: str

    job: str

    match_score: float


class SkillCount(BaseModel):

    skill: str

    count: int


class MatchScoreDistribution(BaseModel):

    range: str

    count: int

class UploadTrend(BaseModel):

    month: str

    uploads: int

class RecentUpload(BaseModel):

    candidate: str

    uploaded_by: str

    uploaded_at: datetime


class ActiveUser(BaseModel):

    full_name: str

    uploads: int

class TopCandidate(BaseModel):

    candidate: str

    job: str

    match_score: float

class DashboardResponse(BaseModel):

    summary: DashboardSummary

    recent_evaluations: list[RecentEvaluation]

    top_skills: list[SkillCount]

    match_score_distribution: list[MatchScoreDistribution]

    upload_trend: list[UploadTrend]

    recent_uploads: list[RecentUpload]

    most_active_users: list[ActiveUser]

    top_candidates: list[TopCandidate]

