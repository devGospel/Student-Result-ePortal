import { useCallback, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

export interface Faculty {
  _id: string;
  name: string;
  dean?: string;
}

export interface CreateFacultyDto {
  name: string;
  dean?: string;
}

interface UseFacultyState {
  isLoading: boolean;
  error: { message: string; status?: number } | null;
}

export const useFaculty = () => {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [state, setState] = useState<UseFacultyState>({ isLoading: false, error: null });

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const listFaculties = useCallback(async (): Promise<Faculty[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Faculty[]>(`${API_BASE_URL}/faculties`, { headers: { ...getAuthHeaders() } });
      setFaculties(response.data);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch faculties', status: error.response?.status } });
      return null;
    }
  }, []);

  const createFaculty = useCallback(async (payload: CreateFacultyDto): Promise<Faculty | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.post<Faculty>(`${API_BASE_URL}/faculties`, payload, { headers: { 'Content-Type': 'application/json', ...getAuthHeaders() } });
      setFaculties((prev) => [response.data, ...prev]);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to create faculty', status: error.response?.status } });
      return null;
    }
  }, []);

  return { faculties, isLoading: state.isLoading, error: state.error, listFaculties, createFaculty };
};


