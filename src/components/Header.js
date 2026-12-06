
import React from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Header() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");
    };

    return (
        <header className="header">

            <Link to="/" className="logo">
                🍽️ 맛집 리뷰
            </Link>

            <nav>

                <Link to="/">
                    리뷰 목록
                </Link>

                {user ? (
                    <>
                        <span>{user.nickname}님</span>

                        <Link to="/write">
                            글쓰기
                        </Link>

                        <button onClick={handleLogout}>
                            로그아웃
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">
                            로그인
                        </Link>

                        <Link to="/signup">
                            회원가입
                        </Link>
                    </>
                )}

            </nav>

        </header>
    );
}

export default Header;
