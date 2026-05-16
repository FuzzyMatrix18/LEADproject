export type UserRole = 'Admin' | 'Sales User'; // [cite: 110, 111]

export interface IUser {
  id?: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole; // 
  createdAt: Date;
}