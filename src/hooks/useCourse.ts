import { useCallback, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/constants/api';

export type CourseType = 'core' | 'elective';

export interface Course {
  _id: string;
  code: string;
  title: string;
  creditUnits: number;
  type: CourseType;
  department: string; // MongoDB ObjectId as string
  level?: number;
}

export interface CreateCourseDto {
  code: string;
  title: string;
  creditUnits: number;
  type: CourseType;
  department: string; // MongoDB ObjectId as string
  level?: number;
}

interface UseCourseState {
  isLoading: boolean;
  error: { message: string; status?: number } | null;
}

export const useCourse = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [state, setState] = useState<UseCourseState>({ isLoading: false, error: null });

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const listCourses = useCallback(async (): Promise<Course[] | null> => {
    setState({ isLoading: true, error: null });
    try {
      const response = await axios.get<Course[]>(`${API_BASE_URL}/courses`, {
        headers: {
          ...getAuthHeaders(),
        },
      });
      setCourses(response.data);
      setState({ isLoading: false, error: null });
      return response.data;
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>; 
      setState({
        isLoading: false,
        error: { message: error.response?.data?.message || 'Failed to fetch courses', status: error.response?.status },
      });
      return null;
    }
  }, []);

  const createCourse = useCallback(
    async (payload: CreateCourseDto): Promise<Course | null> => {
      setState({ isLoading: true, error: null });
      try {
        const response = await axios.post<Course>(`${API_BASE_URL}/courses`, payload, {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
        });
        // Optimistically add to local state
        setCourses((prev) => [response.data, ...prev]);
        setState({ isLoading: false, error: null });
        return response.data;
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>; 
        setState({
          isLoading: false,
          error: { message: error.response?.data?.message || 'Failed to create course', status: error.response?.status },
        });
        return null;
      }
    },
    []
  );

  return {
    courses,
    isLoading: state.isLoading,
    error: state.error,
    listCourses,
    createCourse,
  };
};


