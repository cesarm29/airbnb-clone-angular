import { User, UserCreateInput, UserUpdateInput } from '../../domain/entities/User';

export interface IUserRepository {
  create(input: UserCreateInput): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, input: UserUpdateInput): Promise<User>;
}
