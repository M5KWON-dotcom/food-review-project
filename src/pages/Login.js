
import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            await login(username, password);

            alert("로그인 성공!");

            navigate("/");

        } catch (error) {

            alert("아이디 또는 비밀번호를 확인하세요.");
        }
    };

    return (
        <div className="container">

            <h2>로그인</h2>

            <form onSubmit={handleLogin}>

                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="아이디"
                    required
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호"
                    required
                />

                <button type="submit">
                    로그인
                </button>

            </form>

            <p>
                아직 회원이 아니신가요?
                <Link to="/signup"> 회원가입</Link>
            </p>

        </div>
    );
}

export default Login;
