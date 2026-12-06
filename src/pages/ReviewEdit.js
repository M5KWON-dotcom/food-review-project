
import React, { useEffect, useState } from "react";

import {
    useParams,
    useNavigate
} from "react-router-dom";

import api from "../api/axios";

function ReviewEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        restaurantName: "",
        title: "",
        content: "",
        rating: 5
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        api.get(`/reviews/${id}`)
            .then((response) => {

                const review = response.data;

                setForm({
                    restaurantName: review.restaurantName,
                    title: review.title,
                    content: review.content,
                    rating: review.rating
                });

            })
            .catch(() => {
                alert("게시글을 불러올 수 없습니다.");
                navigate("/");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id, navigate]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/reviews/${id}`, {
                ...form,
                rating: Number(form.rating)
            });

            alert("수정되었습니다.");

            navigate(`/reviews/${id}`);

        } catch (error) {

            alert("수정에 실패했습니다.");
        }
    };

    if (loading) {
        return <p>불러오는 중...</p>;
    }

    return (
        <div className="container">

            <h2>맛집 리뷰 수정</h2>

            <form onSubmit={handleUpdate}>

                <input
                    name="restaurantName"
                    value={form.restaurantName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    required
                />

                <select
                    name="rating"
                    value={form.rating}
                    onChange={handleChange}
                >
                    {[1, 2, 3, 4, 5].map((score) => (
                        <option key={score} value={score}>
                            {score}점
                        </option>
                    ))}
                </select>

                <button type="submit">
                    수정 완료
                </button>

            </form>

        </div>
    );
}

export default ReviewEdit;
