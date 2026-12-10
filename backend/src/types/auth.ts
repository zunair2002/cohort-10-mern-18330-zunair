export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthData {
  user: AuthUser;
  token: string;
}

export interface AuthResponse {
  status: 'success';
  data: AuthData;
}
