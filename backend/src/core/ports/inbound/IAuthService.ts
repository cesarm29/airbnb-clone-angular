export interface AuthPayload {
  userId: string;
  email: string;
  isHost: boolean;
}

export interface LoginResult {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    imageUrl: string | null;
    isHost: boolean;
  };
}

export interface IAuthService {
  register(email: string, password: string, name: string): Promise<LoginResult>;
  login(email: string, password: string): Promise<LoginResult>;
  verifyToken(token: string): AuthPayload;
}
