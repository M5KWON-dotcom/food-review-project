
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api/axios";

function ReviewWrite() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        restaurantName: "",
        title: "",
        content: "",
        rating: 5
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/reviews", {
                ...form,
                rating: Number(form.rating)
            });

            alert("리뷰가 등록되었습니다.");

            navigate("/");

        } catch (error) {

            alert("리뷰 작성에 실패했습니다.");
        }
    };

    return (
        <div className="container">

            <h2>맛집 리뷰 작성</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="restaurantName"
                    placeholder="맛집 이름"
                    value={form.restaurantName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="title"
                    placeholder="제목"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="content"
                    placeholder="맛집 리뷰를 작성하세요."
                    value={form.content}
                    onChange={handleChange}
                    required
                />

                <select
                    name="rating"
                    value={form.rating}
                    onChange={handleChange}
                >
                    <option value="5">5점</option>
                    <option value="4">4점</option>
                    <option value="3">3점</option>
                    <option value="2">2점</option>
                    <option value="1">1점</option>
                </select>

                <button type="submit">
                    리뷰 등록
                </button>

            </form>

        </div>
    );
}

export default ReviewWrite;
