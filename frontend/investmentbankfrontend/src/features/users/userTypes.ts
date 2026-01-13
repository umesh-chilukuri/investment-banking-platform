export interface User {
  id: string;
  username: string;
  email: string;
  role: "ADMIN" | "USER";
  active: boolean;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  role: "ADMIN" | "USER";
}
