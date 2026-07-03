export interface Summary {

    total_candidates: number;

    total_jobs: number;

    total_evaluations: number;

    average_match_score: number;

}

export interface Skill {

    skill: string;

    count: number;

}

export interface MatchScoreDistribution {

    range: string;

    count: number;

}

export interface RecentUpload {

    candidate: string;

    uploaded_by: string;

    uploaded_at: string;

}

export interface ActiveUser {

    full_name: string;

    uploads: number;

}

export interface UploadTrend {

    month: string;

    uploads: number;

}

export interface AnalyticsResponse {

    summary: Summary;

    top_skills: Skill[];

    match_score_distribution: MatchScoreDistribution[];

    upload_trend: UploadTrend[];

    recent_uploads: RecentUpload[];

    most_active_users: ActiveUser[];

}