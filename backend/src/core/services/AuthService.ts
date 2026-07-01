import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IAuthService, AuthPayload, LoginResult } from '../ports/inbound/IAuthService';
import { IUserRepository } from '../ports/outbound/IUserRepository';
import { BadRequestError, UnauthorizedError } from '../domain/exceptions/AppError';

const JWT_SECRET = process.env.JWT_SECRET || 'airbnb-clone-secret-key-2024';
const SALT_ROUNDS = 10;

export class AuthService implements IAuthService {
  constructor(private userRepository: IUserRepository) {}

  async register(email: string, password: string, name: string): Promise<LoginResult> {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      throw new BadRequestError('Email already in use');
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await this.userRepository.create({ email, passwordHash, name });
    const token = this.generateToken({ userId: user.id, email: user.email, isHost: user.isHost });
    return { token, user: { id: user.id, email: user.email, name: user.name, imageUrl: user.imageUrl, isHost: user.isHost } };
  }

  async login(email: string, password: string): Promise<LoginResult> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError('Invalid email or password');
    }
    const token = this.generateToken({ userId: user.id, email: user.email, isHost: user.isHost });
    return { token, user: { id: user.id, email: user.email, name: user.name, imageUrl: user.imageUrl, isHost: user.isHost } };
  }

  verifyToken(token: string): AuthPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as AuthPayload;
    } catch {
      throw new UnauthorizedError('Invalid token');
    }
  }

  private generateToken(payload: AuthPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
  }
}
