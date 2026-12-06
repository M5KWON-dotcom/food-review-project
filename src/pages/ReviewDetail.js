
import React, { useEffect, useState } from "react";

import {
    useParams,
    useNavigate,
    Link
} from "react-router-dom";

import api from "../api/axios";

import { useAuth } from "../context/AuthContext";

function ReviewDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { user } = useAuth();

    const [review, setReview] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        api.get(`/reviews/${id}`)
            .then((response) => {
                setReview(response.data);
            })
            .catch(() => {
                alert("게시글을 찾을 수 없습니다.");
                navigate("/");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id, navigate]);

    const handleDelete = async () => {

        if (!window.confirm("정말 삭제하시겠습니까?")) {
            return;
        }

        try {

            await api.delete(`/reviews/${id}`);

            alert("삭제되었습니다.");

            navigate("/");

        } catch (error) {

            alert("삭제에 실패했습니다.");
        }
    };

    if (loading) {
        return <p>불러오는 중...</p>;
    }

    if (!review) {
        return <p>게시글이 없습니다.</p>;
    }

    const isWriter =
        user && user.id === review.user?.id;

    return (
        <div className="container">

            <h2>{review.title}</h2>

            <p>
                식당 이름: {review.restaurantName}
            </p>

            <p>
                별점: ⭐ {review.rating}
            </p>

            <p>
                작성자: {review.user?.nickname}
            </p>

            <hr />

            <p>{review.content}</p>

            {isWriter && (
                <>

                    <Link to={`/edit/${id}`}>
                        <button>수정</button>
                    </Link>

                    <button onClick={handleDelete}>
                        삭제
                    </button>

                </>
            )}

            <button onClick={() => navigate("/")}>
                목록으로
            </button>

        </div>
    );
}

export default ReviewDetail;
