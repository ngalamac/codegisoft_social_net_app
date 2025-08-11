import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { User, AuthState, LoginCredentials } from '../data/authData';
import { IPADDRESS } from '@/components/ipConfig';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message: string }>;
  register: (userData: Omit<LoginCredentials, 'role'> & { name: string }) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message: string }> => {
    try {
      const { email, password, role } = credentials;
      const response = await axios.post(`http://${IPADDRESS}/users/login`, {
        email: email.toLowerCase(),
        password,
        role
      });
      
      const data = response.data;

      if (!data.success) {
        return { success: false, message: data.message };
      }

      setAuthState({
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true, message: 'Login successful' };
    } catch (error: any) {
      if (error.response) {
        console.error('Login error - Response:', error.response.data, error.response.status);
        return { success: false, message: `Login failed: ${error.response.data?.message || error.response.statusText}` };
      } else if (error.request) {
        console.error('Login error - No response:', error.request);
        return { success: false, message: 'Login failed: No response from server.' };
      } else {
        console.error('Login error - General:', error.message);
        return { success: false, message: `Login failed: ${error.message}` };
      }
    }
  };

  const register = async (userData: Omit<LoginCredentials, 'role'> & { name: string }): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await axios.post(`http://${IPADDRESS}/users/register`, userData);
      const data = response.data;

      if (!data.success) {
        return { success: false, message: data.message };
      }

      return { success: true, message: 'User registered successfully' };
    } catch (error: any) {
      if (error.response) {
        console.error('Registration error - Response:', error.response.data, error.response.status);
        return { success: false, message: `Registration failed: ${error.response.data?.message || error.response.statusText}` };
      } else if (error.request) {
        console.error('Registration error - No response:', error.request);
        return { success: false, message: 'Registration failed: No response from server.' };
      } else {
        console.error('Registration error - General:', error.message);
        return { success: false, message: `Registration failed: ${error.message}` };
      }
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await axios.post(`http://${IPADDRESS}/users/logout`);
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Logout error:', error);
    }
  };

  const checkAuthStatus = async (): Promise<void> => {
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    register,
    logout,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};