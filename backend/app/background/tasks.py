from sqlalchemy.orm import Session

from app.database.database import SessionLocal

from app.modules.ai.service import AIService

from app.core.logger import logger


def run_ai_evaluation(
    candidate_id: int,
    job_id: int
):

    db: Session = SessionLocal()

    try:

        logger.info(
            f"Starting AI evaluation Candidate={candidate_id}, Job={job_id}"
        )

        AIService.evaluate_candidate(
            db=db,
            candidate_id=candidate_id,
            job_id=job_id
        )

        logger.info(
            f"Completed AI evaluation Candidate={candidate_id}, Job={job_id}"
        )

    except Exception as e:

        logger.exception(str(e))

    finally:

        db.close()