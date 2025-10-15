import { useCallback, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

export interface Result {
  _id: string;
  studentId: string; // ObjectId
  courseCode: string; // ObjectId (actually course id)
  score: number;
  semester: string;
  session: string;
  grade?: string;
}

export interface CreateResultDto {
  studentId: string;
  courseCode: string;
  score: number;
  semester: string;
  session: string;
}

interface UseResultState {
  isLoading: boolean;
  error: { message: string; status?: number } | null;
}

export const useResult = () => {
  const [results, setResults] = useState<Result[]>([]);
  const [state, setState] = useState<UseResultState>({ isLoading: false, error: null });

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const listResults = useCallback(async (): Promise<Result[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Result[]>(`${API_BASE_URL}/results`, {
        headers: { ...getAuthHeaders() },
      });
      setResults(response.data);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch results', status: error.response?.status } });
      return null;
    }
  }, []);

  const listResultsByStudent = useCallback(async (studentId: string): Promise<Result[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Result[]>(`${API_BASE_URL}/results/student/${studentId}`, {
        headers: { ...getAuthHeaders() },
      });
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch student results', status: error.response?.status } });
      return null;
    }
  }, []);

  const createResult = useCallback(async (payload: CreateResultDto): Promise<Result | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.post<Result>(`${API_BASE_URL}/results`, payload, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      });
      setResults((prev) => [response.data, ...prev]);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to create result', status: error.response?.status } });
      return null;
    }
  }, []);

  return {
    results,
    isLoading: state.isLoading,
    error: state.error,
    listResults,
    listResultsByStudent,
    createResult,
  };
};


