import json


class PromptBuilder:

    @staticmethod
    def build(candidate, job):

        prompt = f"""
You are an expert Technical Recruiter.

Compare the following resume with the job description.

Candidate

Name:
{candidate.full_name}

Skills:
{candidate.skills}

Experience:
{candidate.total_experience}

Education:
{candidate.education}

Resume:
{candidate.resume_text}

---------------------------------------

Job Title:
{job.title}

Required Skills:
{job.required_skills}

Experience Required:
{job.experience_required}

Description:
{job.description}

---------------------------------------

Return ONLY valid JSON.

JSON Format

{{
    "match_score":0,
    "matching_skills":[],
    "missing_skills":[],
    "strengths":[],
    "weaknesses":[],
    "summary":"",
    "recommendation":"",
    "interview_questions":[
        {{
            "type":"Technical",
            "question":""
        }}
    ]
}}

Do not return markdown.

Do not return explanation.

Return JSON only.
"""

        return prompt