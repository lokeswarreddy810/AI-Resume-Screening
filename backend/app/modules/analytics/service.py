from sqlalchemy.orm import Session

from app.modules.analytics.repository import AnalyticsRepository
from datetime import datetime

class AnalyticsService:

    @staticmethod
    def get_dashboard(db: Session):

        return {

            "summary": {

                "total_candidates": AnalyticsRepository.total_candidates(db),

                "total_jobs": AnalyticsRepository.total_jobs(db),

                "total_evaluations": AnalyticsRepository.total_evaluations(db),

                "average_match_score": AnalyticsRepository.average_match_score(db)

            },

            "recent_evaluations": AnalyticsService.get_recent_evaluations(db),

            "top_skills": AnalyticsService.get_top_skills(db),

            "match_score_distribution": AnalyticsService.get_match_score_distribution(db),

            "upload_trend": AnalyticsService.get_upload_trend(db),

            "top_candidates": AnalyticsService.get_top_candidates(db),

            "recent_uploads": AnalyticsService.get_recent_uploads(db),

            "most_active_users": AnalyticsService.get_most_active_users(db)

        }

    @staticmethod
    def get_recent_evaluations(db: Session):

        evaluations = AnalyticsRepository.recent_evaluations(db)

        return [

            {

                "candidate": evaluation.candidate.full_name,

                "job": evaluation.job.title,

                "match_score": evaluation.match_score

            }

            for evaluation in evaluations

        ]

    @staticmethod
    def get_top_skills(db: Session):

        candidates = AnalyticsRepository.get_all_candidates(db)

        skills = {}

        for candidate in candidates:

            if not candidate.skills:

                continue

            for skill in candidate.skills.split(","):

                skill = skill.strip()

                if not skill:

                    continue

                skills[skill] = skills.get(skill, 0) + 1

        return [

            {

                "skill": key,

                "count": value

            }

            for key, value in sorted(

                skills.items(),

                key=lambda x: x[1],

                reverse=True

            )

        ]

    @staticmethod
    def get_match_score_distribution(db: Session):

        evaluations = AnalyticsRepository.get_all_evaluations(db)

        distribution = {

            "0-20": 0,

            "21-40": 0,

            "41-60": 0,

            "61-80": 0,

            "81-100": 0

        }

        for evaluation in evaluations:

            score = evaluation.match_score

            if score <= 20:

                distribution["0-20"] += 1

            elif score <= 40:

                distribution["21-40"] += 1

            elif score <= 60:

                distribution["41-60"] += 1

            elif score <= 80:

                distribution["61-80"] += 1

            else:

                distribution["81-100"] += 1

        return [

            {

                "range": key,

                "count": value

            }

            for key, value in distribution.items()

        ]

    @staticmethod
    def get_recent_uploads(db: Session):

        candidates = AnalyticsRepository.recent_candidate_uploads(db)

        return [

            {

                "candidate": candidate.full_name,

                "uploaded_by": candidate.created_by_user.full_name,

                "uploaded_at": candidate.created_at

            }

            for candidate in candidates

        ]

    @staticmethod
    def get_most_active_users(db: Session):

        users = AnalyticsRepository.most_active_users(db)

        return [

            {

                "full_name": user.full_name,

                "uploads": user.uploads

            }

            for user in users

        ]
    
    @staticmethod
    def get_upload_trend(db: Session):

        trend = AnalyticsRepository.upload_trend(db)

        return [

            {

                "month": datetime.strptime(
                    item.month,
                    "%Y-%m"
                ).strftime("%b"),

                "uploads": item.uploads

            }

            for item in trend

        ]
    
    @staticmethod
    def get_top_candidates(
        db: Session
    ):

        candidates = AnalyticsRepository.top_candidates(db)

        return [

            {

                "candidate": item.candidate.full_name,

                "job": item.job.title,

                "match_score": item.match_score

            }

            for item in candidates

        ]