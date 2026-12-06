import React, {
    createContext,
    useContext,
    useState
} from "react";

import api from "../api/axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser
            ? JSON.parse(savedUser)
            : null;
    });

    // 로그인
    const login = async (username, password) => {

        const response = await api.post("/auth/login", {
            username,
            password
        });

        const { token, id, nickname } = response.data;

        localStorage.setItem("token", token);

        const userData = { id, nickname };

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setUser(userData);
    };

    // 로그아웃
    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}