import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

// Define interfaces for DTOs and responses
interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
}

interface LoginDto {
  email: string;
  password: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role?: string; // expected values like 'admin', 'user', etc.
}

interface RegisterResponse {
  message: string;
  user: User;
}

interface LoginResponse {
  access_token: string;
  user: User;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthError {
  message: string;
  status?: number;
}


export const useAuth = () => {
  const router = useRouter();
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });
  const [error, setError] = useState<AuthError | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Initialize auth state from local storage
  const initializeAuth = useCallback(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('authUser');
    if (token && user) {
      setAuthState({
        user: JSON.parse(user),
        token,
        isAuthenticated: true,
      });
    }
  }, []);

  // Register function
  const register = useCallback(async (data: CreateUserDto): Promise<RegisterResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post<RegisterResponse>(`${API_BASE_URL}/auth/register`, data);
      setIsLoading(false);
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setIsLoading(false);
      setError({
        message: error.response?.data?.message || 'Registration failed',
        status: error.response?.status,
      });
      return null;
    }
  }, []);

  // Login function
  const login = useCallback(async (data: LoginDto): Promise<LoginResponse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post<LoginResponse>(`${API_BASE_URL}/auth/login`, data);
      const { access_token, user } = response.data;
      localStorage.setItem('authToken', access_token);
      localStorage.setItem('authUser', JSON.stringify(user));
      setAuthState({
        user,
        token: access_token,
        isAuthenticated: true,
      });
      setIsLoading(false);
      if (user?.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/student/dashboard');
      }
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setIsLoading(false);
      setError({
        message: error.response?.data?.message || 'Login failed',
        status: error.response?.status,
      });
      return null;
    }
  }, [router]);

  // Logout function
  const logout = useCallback(async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
    } catch {}
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    setError(null);
    router.push('/');
  }, [router]);

  return {
    authState,
    isAdmin: authState.user?.role === 'admin',
    error,
    isLoading,
    register,
    login,
    logout,
    initializeAuth,
  };
}