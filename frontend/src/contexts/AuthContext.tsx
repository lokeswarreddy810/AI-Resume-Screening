import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode
} from "react";

import { User } from "../modules/auth/types/auth";
import { storage } from "../utils/storage";

interface AuthContextType {

    user: User | null;

    isAuthenticated: boolean;

    loading: boolean;

    login: (
        token: string,
        user: User
    ) => void;

    logout: () => void;

}

const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
);

interface Props {

    children: ReactNode;

}

export function AuthProvider({

    children

}: Props) {

    const [user, setUser] = useState<User | null>(null);

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        console.log("========== APP START ==========");

        const token = storage.getToken();

        const storedUser = storage.getUser();

        console.log("Token from Storage :", token);

        console.log("User from Storage :", storedUser);

        if (token && storedUser) {

            console.log("Existing Login Found");

            setUser(storedUser);

            setIsAuthenticated(true);

        } else {

            console.log("No Login Found");

        }

        setLoading(false);

    }, []);

    function login(
        token: string,
        user: User
    ) {

        console.log("========== LOGIN ==========");

        storage.setToken(token);

        storage.setUser(user);

        setUser(user);

        setIsAuthenticated(true);

    }

    function logout() {

        console.log("========== LOGOUT ==========");

        storage.clear();

        setUser(null);

        setIsAuthenticated(false);

    }

    return (

        <AuthContext.Provider

            value={{

                user,

                isAuthenticated,

                loading,

                login,

                logout

            }}

        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}