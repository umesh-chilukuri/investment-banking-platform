import axiosInstance from "../../services/axiosInstance";
import axios from "axios";
import type { CreateUserRequest, User } from "./userTypes";

// Public endpoint to create first admin (no auth required)
export const createAdminPublicAPI = async (
  request: Omit<CreateUserRequest, "role">
): Promise<User> => {
  // Use base axios instance without auth token for public endpoint
  const res = await axios.post(
    `${axiosInstance.defaults.baseURL}/public/admin`,
    request
  );
  return res.data.data;
};

export const createUserAPI = async (
  request: CreateUserRequest
): Promise<User> => {
  const res = await axiosInstance.post("/admin/users", request);
  return res.data.data;
};

export const fetchUsersAPI = async (): Promise<User[]> => {
  const res = await axiosInstance.get("/admin/users");
  return res.data.data;
};

export const updateUserStatusAPI = async (
  userId: string,
  active: boolean
): Promise<User> => {
  // Backend expects @RequestParam, so use query parameter
  const res = await axiosInstance.put(
    `/admin/users/${userId}/status?active=${active}`
  );
  return res.data.data;
};
