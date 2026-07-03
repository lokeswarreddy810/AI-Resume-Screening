from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.enums.employment_type import EmploymentType


class JobCreate(BaseModel):

    title: str

    required_skills: str

    experience_required: int

    location: str

    employment_type: EmploymentType

    description: str


class JobUpdate(BaseModel):

    title: str

    required_skills: str

    experience_required: int

    location: str

    employment_type: EmploymentType

    description: str


class JobResponse(BaseModel):

    id: int

    title: str

    required_skills: str

    experience_required: int

    location: str

    employment_type: EmploymentType

    description: str

    created_by: int

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


class JobDeleteResponse(BaseModel):

    success: bool

    message: str