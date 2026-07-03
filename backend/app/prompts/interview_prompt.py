def get_interview_prompt():

    return """
Based on the resume and job description, generate interview questions.

Generate exactly:

5 Technical Questions

3 Behavioral Questions

2 Scenario Based Questions

Return ONLY JSON.

Example:

{
    "interview_questions":[
        {
            "type":"Technical",
            "question":"Explain Dependency Injection."
        },
        {
            "type":"Behavioral",
            "question":"Describe a difficult project."
        },
        {
            "type":"Scenario",
            "question":"How would you optimize a slow API?"
        }
    ]
}
"""