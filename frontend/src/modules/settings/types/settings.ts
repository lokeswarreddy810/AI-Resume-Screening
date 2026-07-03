export interface UserProfile {

    id: number;

    full_name: string;

    email: string;

    role: string;

}

export interface ChangePasswordRequest {

    current_password: string;

    new_password: string;

}