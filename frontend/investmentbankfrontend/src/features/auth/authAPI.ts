import axiosInstance from "../../services/axiosInstance";
import type { LoginRequest, LoginResponse, UserProfile } from "./authTypes";

export const loginAPI = async (request: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post("/auth/login", request);
  return response.data.data; // ApiResponse<T>
};

export const getUserProfileAPI = async (): Promise<UserProfile> => {
  const response = await axiosInstance.get("/users/me");
  return response.data.data;
};
