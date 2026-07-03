export interface EvaluationRequest {

    candidate_id: number;

    job_id: number;

}

export interface EvaluationHistory {

    id: number;

    candidate: string;

    job: string;

    match_score: number;

    recommendation: string;

    created_at: string;

}

export interface InterviewQuestion {

    type: string;

    question: string;

}

export interface EvaluationDetails {

    id: number;

    candidate: string;

    job: string;

    match_score: number;

    strengths: string;

    weaknesses: string;

    missing_skills: string;

    summary: string;

    recommendation: string;

    created_at: string;

    interview_questions: InterviewQuestion[];

}