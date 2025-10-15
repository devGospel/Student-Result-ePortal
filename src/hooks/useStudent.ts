import { useCallback, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

export interface Student {
  _id: string;
  studentId: string;
  matricNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string; // ISO string
  gender?: string;
  email?: string;
  phone?: string;
  cgpa: number;
  department: string; // ObjectId
  level?: number;
}

export interface CreateStudentDto {
  studentId: string;
  matricNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  gender?: string;
  email?: string;
  phone?: string;
  cgpa: number;
  department: string;
  level?: number;
}

interface UseStudentState {
  isLoading: boolean;
  error: { message: string; status?: number } | null;
}

export const useStudent = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [state, setState] = useState<UseStudentState>({ isLoading: false, error: null });

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const listStudents = useCallback(async (): Promise<Student[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Student[]>(`${API_BASE_URL}/students`, {
        headers: { ...getAuthHeaders() },
      });
      setStudents(response.data);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch students', status: error.response?.status } });
      return null;
    }
  }, []);

  const getStudent = useCallback(async (id: string): Promise<Student | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Student>(`${API_BASE_URL}/students/${id}`, {
        headers: { ...getAuthHeaders() },
      });
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to fetch student', status: error.response?.status } });
      return null;
    }
  }, []);

  const createStudent = useCallback(async (payload: CreateStudentDto): Promise<Student | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.post<Student>(`${API_BASE_URL}/students`, payload, {
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      });
      setStudents((prev) => [response.data, ...prev]);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setState({ isLoading: false, error: { message: error.response?.data?.message || 'Failed to create student', status: error.response?.status } });
      return null;
    }
  }, []);

  return {
    students,
    isLoading: state.isLoading,
    error: state.error,
    listStudents,
    getStudent,
    createStudent,
  };
};


