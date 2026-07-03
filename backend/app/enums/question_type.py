from enum import Enum


class QuestionType(str, Enum):
    TECHNICAL = "TECHNICAL"
    SCENARIO = "SCENARIO"
    BEHAVIORAL = "BEHAVIORAL"