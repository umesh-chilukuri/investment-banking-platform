export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  role: "ADMIN" | "USER";
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: "ADMIN" | "USER";
  active: boolean;
}

export interface AuthState {
  token: string | null;
  username: string | null;
  role: "ADMIN" | "USER" | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
