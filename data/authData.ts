export type CourseName =
  | 'React Native'
  | 'Full Stack Development'
  | 'UI/UX Design'
  | 'Flutter'
  | 'iOS Development'
  | 'React'
  | 'Node.js'
  | 'MongoDB';

export type DepartmentName =
  | 'Mobile Development'
  | 'Full Stack Development'
  | 'System Administration';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'student' | 'mentor' | 'admin';
  avatar?: string;
  phone?: string;
  department?: DepartmentName;
  courses?: CourseName[];
  status: 'active' | 'inactive';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: 'student' | 'mentor' | 'admin';
}