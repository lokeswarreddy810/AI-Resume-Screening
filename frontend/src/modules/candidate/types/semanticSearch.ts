export interface SemanticSearchRequest {

    query: string;

    top_k: number;

}

export interface SemanticCandidate {

    id: number;

    full_name: string;

    email: string;

    skills: string;

    total_experience: number;

    similarity: number;

}

export interface SemanticSearchResponse {

    candidates: SemanticCandidate[];

}