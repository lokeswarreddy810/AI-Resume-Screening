import api from "../../../api/axios";

import {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse
} from "../types/auth";

class AuthService {

    async login(
        data: LoginRequest
    ): Promise<LoginResponse> {

        const formData = new URLSearchParams();

        formData.append(
            "username",
            data.email
        );

        formData.append(
            "password",
            data.password
        );

        const response = await api.post(
            "/auth/login",
            formData,
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        return response.data;

    }

    async register(
        data: RegisterRequest
    ): Promise<RegisterResponse> {

        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data;

    }

    async getCurrentUser() {

        const response = await api.get(
            "/auth/me"
        );

        return response.data;

    }

    async changePassword(
        currentPassword: string,
        newPassword: string
    ) {

        const response = await api.put(
            "/auth/change-password",
            {
                current_password: currentPassword,
                new_password: newPassword
            }
        );

        return response.data;

    }

}

export default new AuthService();