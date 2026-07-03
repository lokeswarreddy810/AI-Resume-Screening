export interface LoginRequest {

    email: string;

    password: string;

}

export interface RegisterRequest {

    full_name: string;

    email: string;

    password: string;

    role: string;

}

export interface User {

    id: number;

    full_name: string;

    email: string;

    role: string;

    is_active: boolean;

    created_at: string;

}

export interface LoginResponse {

    access_token: string;

    token_type: string;

    user: User;

}

export interface RegisterResponse {

    message: string;

    user: User;

}