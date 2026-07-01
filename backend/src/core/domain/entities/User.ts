export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  imageUrl: string | null;
  isHost: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCreateInput {
  email: string;
  passwordHash: string;
  name: string;
  imageUrl?: string;
}

export interface UserUpdateInput {
  name?: string;
  imageUrl?: string;
  isHost?: boolean;
}
