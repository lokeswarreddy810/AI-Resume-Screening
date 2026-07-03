import { ActiveUser, RecentUpload, UploadTrend } from "./analytics";

export interface DashboardSummary {

    total_candidates: number;

    total_jobs: number;

    total_evaluations: number;

    average_match_score: number;

}

export interface RecentEvaluation {

    candidate: string;

    job: string;

    match_score: number;

}

export interface SkillCount {

    skill: string;

    count: number;

}

export interface MatchScoreDistribution {

    range: string;

    count: number;

}

export interface DashboardResponse {

    summary: DashboardSummary;

    recent_evaluations: RecentEvaluation[];

    top_skills: SkillCount[];

    match_score_distribution: MatchScoreDistribution[];

    upload_trend: UploadTrend[];

    top_candidates: TopCandidate[];

    recent_uploads: RecentUpload[];

    most_active_users: ActiveUser[];

}

export interface TopCandidate {

    candidate: string;

    job: string;

    match_score: number;

}