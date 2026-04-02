export type UserRole = 'admin' | 'client';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  loading: boolean;
}

export interface Interpreter {
  id: string;
  name: string;
  languages: string[];
  specialties: string[];
  rating: number;
  available: boolean;
  avatar: string;
}

export interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  interpreterId: string;
  interpreterName: string;
  date: string;
  duration: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  language: string;
  notes?: string;
}