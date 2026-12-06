
import api from "./axios";

// 회원가입
export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

// 로그인
export const login = async (loginData) => {
  const response = await api.post("/auth/login", loginData);

  // JWT 토큰 저장
  localStorage.setItem("token", response.data.token);

  return response.data;
};
