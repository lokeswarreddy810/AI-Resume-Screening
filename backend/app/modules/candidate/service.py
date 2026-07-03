import shutil
import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile
from sqlalchemy.orm import Session

import os

from app.modules.candidate.schemas import (
    SemanticSearchRequest,
    SemanticSearchResponse,
    SemanticSearchResult
)

from app.ai.embedding import EmbeddingService
from app.models.candidate import Candidate
from app.modules.candidate.repository import CandidateRepository
from app.modules.candidate.schemas import CandidateUpdate
from app.utils.resume_parser import ResumeParser


UPLOAD_FOLDER = "app/uploads/resumes"

ALLOWED_EXTENSIONS = {".pdf", ".docx"}


class CandidateService:

    @staticmethod
    def semantic_search(
        db: Session,
        request: SemanticSearchRequest
    ):

        query_embedding = EmbeddingService.generate_embedding(
            request.query
        )

        candidates = CandidateRepository.get_candidates_with_embeddings(db)

        results = []

        for candidate in candidates:

            if (
                not candidate.embedding_path
                or
                not os.path.exists(candidate.embedding_path)
            ):
                continue

            candidate_embedding = EmbeddingService.load_embedding(
                candidate.embedding_path
            )

            similarity = EmbeddingService.cosine_similarity(
                query_embedding,
                candidate_embedding
            )

            results.append(

                SemanticSearchResult(

                    id=candidate.id,

                    full_name=candidate.full_name,

                    email=candidate.email,

                    skills=candidate.skills,

                    total_experience=candidate.total_experience,

                    similarity=round(similarity * 100, 2)

                )

            )

        results.sort(

            key=lambda x: x.similarity,

            reverse=True

        )

        return SemanticSearchResponse(

            candidates=results[: request.top_k]

        )

    @staticmethod
    def upload_resume(
        db: Session,
        file: UploadFile,
        created_by: int = 1
    ):

        if file is None:
            raise HTTPException(
                status_code=400,
                detail="Resume file is required."
            )

        if not file.filename:
            raise HTTPException(
                status_code=400,
                detail="Invalid filename."
            )

        extension = Path(file.filename).suffix.lower()

        if extension not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail="Only PDF and DOCX files are allowed."
            )

        upload_dir = Path(UPLOAD_FOLDER)

        upload_dir.mkdir(
            parents=True,
            exist_ok=True
        )

        unique_filename = f"{uuid.uuid4()}{extension}"

        file_path = upload_dir / unique_filename

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(
                file.file,
                buffer
            )

        resume = ResumeParser.parse(
            str(file_path)
        )

        existing = CandidateRepository.get_by_email(
            db,
            resume["email"]
        )

        if existing:

            file_path.unlink(missing_ok=True)

            raise HTTPException(
                status_code=400,
                detail="Candidate already exists."
            )

        embedding = EmbeddingService.generate_embedding(
            resume["resume_text"]
        )

        embedding_path = EmbeddingService.save_embedding(
            embedding,
            Path(unique_filename).stem
        )

        candidate = Candidate(

            full_name=resume["full_name"],

            email=resume["email"],

            phone=resume["phone"],

            skills=resume["skills"],

            education=resume["education"],

            total_experience=resume["experience"],

            resume_file=unique_filename,

            resume_text=resume["resume_text"],

            embedding_path=embedding_path,

            created_by=created_by

        )

        return CandidateRepository.create(
            db,
            candidate
        )

    @staticmethod
    def get_all_candidates(
        db: Session,
        skip: int = 0,
        limit: int = 100
    ):

        return CandidateRepository.get_all(
            db,
            skip,
            limit
        )

    @staticmethod
    def get_candidate(
        db: Session,
        candidate_id: int
    ):

        candidate = CandidateRepository.get_by_id(
            db,
            candidate_id
        )

        if candidate is None:

            raise HTTPException(
                status_code=404,
                detail="Candidate not found."
            )

        return candidate

    @staticmethod
    def update_candidate(
        db: Session,
        candidate_id: int,
        data: CandidateUpdate
    ):

        candidate = CandidateRepository.get_by_id(
            db,
            candidate_id
        )

        if candidate is None:

            raise HTTPException(
                status_code=404,
                detail="Candidate not found."
            )

        candidate.full_name = data.full_name
        candidate.email = data.email
        candidate.phone = data.phone
        candidate.total_experience = data.total_experience
        candidate.education = data.education
        candidate.skills = data.skills

        return CandidateRepository.update(
            db,
            candidate
        )

    @staticmethod
    def search_candidates(
        db: Session,
        keyword: str
    ):

        return CandidateRepository.search(
            db,
            keyword
        )

    @staticmethod
    def search_by_skill(
        db: Session,
        skill: str
    ):

        return CandidateRepository.search_by_skill(
            db,
            skill
        )

    @staticmethod
    def search_by_experience(
        db: Session,
        experience: int
    ):

        return CandidateRepository.search_by_experience(
            db,
            experience
        )

    @staticmethod
    def delete_candidate(
        db: Session,
        candidate_id: int
    ):

        candidate = CandidateRepository.get_by_id(
            db,
            candidate_id
        )

        if candidate is None:

            raise HTTPException(
                status_code=404,
                detail="Candidate not found."
            )

        resume_path = Path(
            UPLOAD_FOLDER
        ) / candidate.resume_file

        if resume_path.exists():

            resume_path.unlink()

        if candidate.embedding_path:

            embedding_file = Path(
                candidate.embedding_path
            )

            if embedding_file.exists():

                embedding_file.unlink()

        CandidateRepository.delete(
            db,
            candidate
        )

        return {

            "success": True,

            "message": "Candidate deleted successfully."

        }