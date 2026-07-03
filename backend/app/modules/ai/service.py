from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.core.logger import logger

from app.models.candidate import Candidate
from app.models.job import Job
from app.models.evaluation import Evaluation
from app.models.interview_question import InterviewQuestion

from app.modules.ai.matcher import ResumeMatcher
from app.modules.ai.repository import AIRepository

from app.enums.question_type import QuestionType

from app.exceptions.custom_exceptions import AIServiceException


class AIService:

    @staticmethod
    def evaluate_candidate(
        db: Session,
        candidate_id: int,
        job_id: int
    ):

        try:

            candidate = (
                db.query(Candidate)
                .filter(Candidate.id == candidate_id)
                .first()
            )

            if not candidate:
                raise HTTPException(
                    status_code=404,
                    detail="Candidate not found."
                )

            logger.info(
                f"Candidate Loaded: {candidate.id} - {candidate.full_name}"
            )

            job = (
                db.query(Job)
                .filter(Job.id == job_id)
                .first()
            )

            if not job:
                raise HTTPException(
                    status_code=404,
                    detail="Job not found."
                )

            logger.info(
                f"Job Loaded: {job.id} - {job.title}"
            )

            logger.info(
                "Sending resume to Gemini for evaluation..."
            )

            ai_result = ResumeMatcher.evaluate(
                candidate,
                job
            )

            logger.info(
                "Gemini evaluation completed successfully."
            )

            evaluation = Evaluation(

                candidate_id=candidate.id,

                job_id=job.id,

                match_score=ai_result.match_score,

                missing_skills=", ".join(
                    ai_result.missing_skills
                ),

                strengths=", ".join(
                    ai_result.strengths
                ),

                weaknesses=", ".join(
                    ai_result.weaknesses
                ),

                summary=ai_result.summary,

                recommendation=ai_result.recommendation

            )

            evaluation = AIRepository.save_evaluation(
                db,
                evaluation
            )

            logger.info(
                f"Evaluation Saved Successfully. ID={evaluation.id}"
            )

            questions = []

            for item in ai_result.interview_questions:

                question_type = item.type.lower()

                if question_type == "technical":

                    qtype = QuestionType.TECHNICAL

                elif question_type == "behavioral":

                    qtype = QuestionType.BEHAVIORAL

                else:

                    qtype = QuestionType.SCENARIO

                questions.append(

                    InterviewQuestion(

                        evaluation_id=evaluation.id,

                        question_type=qtype,

                        question=item.question

                    )

                )

            AIRepository.save_questions(
                db,
                questions
            )

            logger.info(
                f"{len(questions)} interview questions saved successfully."
            )

            logger.info(
                "AI Resume Evaluation Completed Successfully."
            )

            return {

                "evaluation_id": evaluation.id,

                "candidate": candidate.full_name,

                "job": job.title,

                "match_score": ai_result.match_score,

                "matching_skills": ai_result.matching_skills,

                "missing_skills": ai_result.missing_skills,

                "strengths": ai_result.strengths,

                "weaknesses": ai_result.weaknesses,

                "summary": ai_result.summary,

                "recommendation": ai_result.recommendation,

                "interview_questions": [

                    {
                        "type": question.type,
                        "question": question.question
                    }

                    for question in ai_result.interview_questions

                ]

            }
        

        except HTTPException:
            raise

        except AIServiceException as e:

            logger.exception(
                f"AI Service Error: {str(e)}"
            )

            raise HTTPException(
                status_code=500,
                detail=str(e)
            )

        except Exception as e:

            logger.exception(
                "Unexpected Error During AI Evaluation."
            )

            raise HTTPException(
                status_code=500,
                detail=f"Internal Server Error: {str(e)}"
            )

    @staticmethod
    def get_all_evaluations(
        db: Session
    ):

        evaluations = AIRepository.get_all_evaluations(db)

        results = []

        for evaluation in evaluations:

            results.append({

                "id": evaluation.id,

                "candidate": evaluation.candidate.full_name,

                "job": evaluation.job.title,

                "match_score": evaluation.match_score,

                "recommendation": evaluation.recommendation,

                "created_at": evaluation.created_at

            })

        return results

    @staticmethod
    def get_evaluation(
        db: Session,
        evaluation_id: int
    ):

        evaluation = AIRepository.get_evaluation_by_id(
            db,
            evaluation_id
        )

        if not evaluation:

            raise HTTPException(
                status_code=404,
                detail="Evaluation not found."
            )

        questions = []

        for question in evaluation.interview_questions:

            questions.append({

                "type": question.question_type.value.title(),

                "question": question.question

            })

        return {

            "id": evaluation.id,

            "candidate": evaluation.candidate.full_name,

            "job": evaluation.job.title,

            "match_score": evaluation.match_score,

            "strengths": evaluation.strengths,

            "weaknesses": evaluation.weaknesses,

            "missing_skills": evaluation.missing_skills,

            "summary": evaluation.summary,

            "recommendation": evaluation.recommendation,

            "created_at": evaluation.created_at,

            "interview_questions": questions

        }