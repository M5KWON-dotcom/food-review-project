
import React, {
    useEffect,
    useState
} from "react";

import { Link } from "react-router-dom";

import api from "../api/axios";

import { useAuth } from "../context/AuthContext";

function ReviewList() {

    const [reviews, setReviews] = useState([]);

    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    useEffect(() => {

        api.get("/reviews")
            .then((response) => {
                setReviews(response.data);
            })
            .catch(() => {
                alert("리뷰 조회에 실패했습니다.");
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <p>불러오는 중입니다...</p>;
    }

    return (
        <div className="container">

            <h2>맛집 리뷰 게시판</h2>

            {user && (
                <Link to="/write">
                    <button>리뷰 작성하기</button>
                </Link>
            )}

            {reviews.length === 0 ? (

                <p>등록된 리뷰가 없습니다.</p>

            ) : (

                reviews.map((review) => (

                    <div
                        className="review-card"
                        key={review.id}
                    >

                        <h3>
                            <Link to={`/reviews/${review.id}`}>
                                {review.title}
                            </Link>
                        </h3>

                        <p>
                            맛집: {review.restaurantName}
                        </p>

                        <p>
                            별점: ⭐ {review.rating}
                        </p>

                        <p>{review.content}</p>

                        <small>
                            작성자: {review.user?.nickname}
                        </small>

                    </div>

                ))
            )}

        </div>
    );
}

export default ReviewList;
