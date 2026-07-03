def get_evaluation_prompt():

    return """
Return ONLY valid JSON.

Never explain.

Never write markdown.

Never use ```json.

Required JSON:

{
    "match_score":0,
    "matching_skills":[],
    "missing_skills":[],
    "strengths":[],
    "weaknesses":[],
    "summary":"",
    "recommendation":"",
    "interview_questions":[]
}
"""