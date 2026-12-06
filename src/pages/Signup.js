
import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import api from "../api/axios";

function Signup() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
        nickname: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            await api.post("/auth/signup", form);

            alert("회원가입이 완료되었습니다.");

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "회원가입에 실패했습니다."
            );
        }
    };

    return (
        <div className="container">

            <h2>회원가입</h2>

            <form onSubmit={handleSignup}>

                <input
                    name="username"
                    placeholder="아이디"
                    value={form.username}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="비밀번호"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <input
                    name="nickname"
                    placeholder="닉네임"
                    value={form.nickname}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    회원가입
                </button>

            </form>

            <p>
                이미 회원이신가요?
                <Link to="/login"> 로그인</Link>
            </p>

        </div>
    );
}

export default Signup;
