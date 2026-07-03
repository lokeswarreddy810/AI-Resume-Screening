export interface Candidate {

    id: number;

    full_name: string;

    email: string;

    phone: string;

    skills: string;

    education: string;

    total_experience: number;

    resume_file: string;

    resume_text: string;

    embedding_path: string | null;

    created_by: number;

    created_at: string;

    updated_at: string;

}