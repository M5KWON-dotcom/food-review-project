
import api from "./axios";

// 리뷰 전체 조회
export const getReviews = async () => {
  const response = await api.get("/reviews");
  return response.data;
};

// 리뷰 상세 조회
export const getReview = async (id) => {
  const response = await api.get(`/reviews/${id}`);
  return response.data;
};

// 리뷰 작성
export const createReview = async (reviewData) => {
  const response = await api.post("/reviews", reviewData);
  return response.data;
};

// 리뷰 수정
export const updateReview = async (id, reviewData) => {
  const response = await api.put(`/reviews/${id}`, reviewData);
  return response.data;
};

// 리뷰 삭제
export const deleteReview = async (id) => {
  const response = await api.delete(`/reviews/${id}`);
  return response.data;
};
