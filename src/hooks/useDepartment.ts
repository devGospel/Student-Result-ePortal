import { useCallback, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

export interface Department {
  _id: string;
  name: string;
  faculty?: string;
  headOfDepartment?: string;
}

export interface CreateDepartmentDto {
  name: string;
  faculty?: string; // now facultyId
  headOfDepartment?: string;
}

interface UseDepartmentState {
  isLoading: boolean;
  error: { message: string; status?: number } | null;
}

export const useDepartment = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [state, setState] = useState<UseDepartmentState>({ isLoading: false, error: null });

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const listDepartments = useCallback(async (): Promise<Department[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Department[]>(`${API_BASE_URL}/departments`, {
        headers: { ...getAuthHeaders() },
      });
      setDepartments(response.data);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch departments', status: error.response?.status } });
      return null;
    }
  }, []);

  const createDepartment = useCallback(async (payload: CreateDepartmentDto): Promise<Department | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.post<Department>(`${API_BASE_URL}/departments`, payload, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      });
      setDepartments((prev) => [response.data, ...prev]);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to create department', status: error.response?.status } });
      return null;
    }
  }, []);

  return {
    departments,
    isLoading: state.isLoading,
    error: state.error,
    listDepartments,
    createDepartment,
  };
};


