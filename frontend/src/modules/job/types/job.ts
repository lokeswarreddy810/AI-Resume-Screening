export interface Job {

    id: number;

    title: string;

    required_skills: string;

    experience_required: number;

    location: string;

    employment_type: string;

    description: string;

    created_at?: string;

}

export interface CreateJobRequest {

    title: string;

    required_skills: string;

    experience_required: number;

    location: string;

    employment_type: string;

    description: string;

}

export interface UpdateJobRequest {

    title: string;

    required_skills: string;

    experience_required: number;

    location: string;

    employment_type: string;

    description: string;

}