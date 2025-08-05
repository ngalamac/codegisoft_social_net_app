import React, { createContext, useContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState, LoginCredentials, mockUsers } from '../data/authData';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message: string }>;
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
    isLoading: false, // Changed to false for now
  });

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message: string }> => {
    try {
      // Find user in mock data
      const user = mockUsers.find(
        u => u.email.toLowerCase() === credentials.email.toLowerCase() && 
             u.password === credentials.password &&
             u.role === credentials.role
      );

      if (!user) {
        return { success: false, message: 'Invalid credentials or role mismatch' };
      }

      if (user.status !== 'active') {
        return { success: false, message: 'Account is inactive. Please contact support.' };
      }

      // Store user data (using state for now instead of AsyncStorage)
      // await AsyncStorage.setItem('user', JSON.stringify(user));
      // await AsyncStorage.setItem('isAuthenticated', 'true');

      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true, message: 'Login successful' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // await AsyncStorage.removeItem('user');
      // await AsyncStorage.removeItem('isAuthenticated');
      
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const checkAuthStatus = async (): Promise<void> => {
    try {
      // For now, just set loading to false
      // const [userJson, isAuthenticatedStr] = await Promise.all([
      //   AsyncStorage.getItem('user'),
      //   AsyncStorage.getItem('isAuthenticated'),
      // ]);

      // if (userJson && isAuthenticatedStr === 'true') {
      //   const user = JSON.parse(userJson);
      //   setAuthState({
      //     user,
      //     isAuthenticated: true,
      //     isLoading: false,
      //   });
      // } else {
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      // }
    } catch (error) {
      console.error('Auth check error:', error);
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
