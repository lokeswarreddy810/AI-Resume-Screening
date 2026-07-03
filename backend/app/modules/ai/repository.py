from sqlalchemy.orm import Session

from app.models.evaluation import Evaluation
from app.models.interview_question import InterviewQuestion


class AIRepository:

    @staticmethod
    def save_evaluation(
        db: Session,
        evaluation: Evaluation
    ):

        db.add(evaluation)

        db.commit()

        db.refresh(evaluation)

        return evaluation

    @staticmethod
    def save_questions(
        db: Session,
        questions: list[InterviewQuestion]
    ):

        db.add_all(questions)

        db.commit()

    @staticmethod
    def get_all_evaluations(
        db: Session
    ):

        return (

            db.query(Evaluation)

            .order_by(
                Evaluation.created_at.desc()
            )

            .all()

        )

    @staticmethod
    def get_evaluation_by_id(
        db: Session,
        evaluation_id: int
    ):

        return (

            db.query(Evaluation)

            .filter(
                Evaluation.id == evaluation_id
            )

            .first()

        )