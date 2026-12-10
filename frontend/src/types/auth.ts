export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthSession {
  user: AuthUser;
  token: string;
}

export interface AuthResponse {
  status: 'success';
  data: AuthSession;
}

export interface AuthDialogProps {
  register: boolean;
  onSuccess: (session: AuthSession) => void;
}
