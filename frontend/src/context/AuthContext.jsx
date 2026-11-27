import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("soundify_user");
        return saved ? JSON.parse(saved) : null;
    });

    const [loading, setLoading] = useState(false);

    const saveUser = (userData) => {
        setUser(userData);
        localStorage.setItem("soundify_user", JSON.stringify(userData));
    };

    const register = async (formData) => {
        setLoading(true);
        try {
            const response = await api.post("/auth/register", formData);
            saveUser(response.data.user);
            return response.data;
        } finally {
            setLoading(false);
        }
    };

    const login = async (username, password) => {
        setLoading(true);
        try {
            const response = await api.post("/auth/login", {
                username,
                email: username,
                password
            });

            saveUser(response.data.user);
            return response.data;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await api.post("/auth/logout");
        } finally {
            setUser(null);
            localStorage.removeItem("soundify_user");
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            register,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
