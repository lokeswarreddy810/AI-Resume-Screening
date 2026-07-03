from datetime import datetime
from typing import Literal

from pydantic import BaseModel


class EvaluationRequest(BaseModel):

    candidate_id: int

    job_id: int


class InterviewQuestionModel(BaseModel):

    type: Literal[
        "Technical",
        "Behavioral",
        "Scenario"
    ]

    question: str


class GeminiEvaluationResult(BaseModel):

    match_score: float

    matching_skills: list[str]

    missing_skills: list[str]

    strengths: list[str]

    weaknesses: list[str]

    summary: str

    recommendation: str

    interview_questions: list[
        InterviewQuestionModel
    ]


class EvaluationResultResponse(BaseModel):

    evaluation_id: int

    candidate: str

    job: str

    match_score: float

    matching_skills: list[str]

    missing_skills: list[str]

    strengths: list[str]

    weaknesses: list[str]

    summary: str

    recommendation: str

    interview_questions: list[
        InterviewQuestionModel
    ]


class EvaluationListItem(BaseModel):

    id: int

    candidate: str

    job: str

    match_score: float

    recommendation: str

    created_at: datetime


class EvaluationDetailsResponse(BaseModel):

    id: int

    candidate: str

    job: str

    match_score: float

    strengths: str | None = None

    weaknesses: str | None = None

    missing_skills: str | None = None

    summary: str | None = None

    recommendation: str | None = None

    created_at: datetime

    interview_questions: list[
        InterviewQuestionModel
    ] = []