'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useDepartment } from '@/hooks/useDepartment';
import { useCourse } from '@/hooks/useCourse';
import { useStudent } from '@/hooks/useStudent';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { FaUniversity, FaBook, FaUserGraduate, FaSearch } from 'react-icons/fa';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

const AdminDashboard: React.FC = () => {
  const router = useRouter();
  const { authState, isAdmin, initializeAuth } = useAuth();
  const { departments, listDepartments } = useDepartment();
  const { courses, listCourses } = useCourse();
  const { students, listStudents } = useStudent();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!authState.isAuthenticated) return;
    if (!isAdmin) router.replace('/student/dashboard');
  }, [authState.isAuthenticated, isAdmin, router]);

  useEffect(() => {
    if (!authState.isAuthenticated || !isAdmin) return;
    listDepartments();
    listCourses();
    listStudents();
  }, [authState.isAuthenticated, isAdmin, listDepartments, listCourses, listStudents]);

  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = query.toLowerCase();
    return courses.filter((c) => `${c.code} ${c.title}`.toLowerCase().includes(q));
  }, [courses, query]);

  const filteredStudents = useMemo(() => {
    const q = query.toLowerCase();
    return students.filter((s) => `${s.firstName} ${s.lastName} ${s.matricNumber}`.toLowerCase().includes(q));
  }, [students, query]);

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Enrollments',
        data: [12, 19, 9, 15, 22, 30],
        borderColor: '#7c3aed',
        backgroundColor: 'rgba(124,58,237,0.2)',
        tension: 0.4,
      },
    ],
  };

  const donutData = {
    labels: ['Core', 'Elective'],
    datasets: [
      {
        data: [courses.filter(c => c.type === 'core').length, courses.filter(c => c.type === 'elective').length],
        backgroundColor: ['#7c3aed', '#c4b5fd'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <AdminHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <div className="flex items-center gap-3 text-purple-700">
              <FaUniversity />
              <span className="font-medium">Departments</span>
            </div>
            <p className="text-3xl mt-2 text-purple-700 font-semibold">{departments.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <div className="flex items-center gap-3 text-purple-700">
              <FaBook />
              <span className="font-medium">Courses</span>
            </div>
            <p className="text-3xl mt-2 text-purple-700 font-semibold">{courses.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <div className="flex items-center gap-3 text-purple-700">
              <FaUserGraduate />
              <span className="font-medium">Students</span>
            </div>
            <p className="text-3xl mt-2 text-purple-700 font-semibold">{students.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <h3 className="text-lg font-medium text-purple-700 mb-4">Enrollment Trend</h3>
            <Line data={lineData} />
          </div>
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <h3 className="text-lg font-medium text-purple-700 mb-4">Course Types</h3>
            <Doughnut data={donutData} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow border border-purple-100">
          <div className="flex items-center justify-between p-4">
            <h3 className="text-lg font-medium text-purple-700">Courses</h3>
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-purple-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or students..."
                className="pl-9 pr-3 py-2 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-purple-100 text-purple-700">
                <tr>
                  <th className="py-2 px-4">Code</th>
                  <th className="py-2 px-4">Title</th>
                  <th className="py-2 px-4">Units</th>
                  <th className="py-2 px-4">Type</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map((c) => (
                  <tr key={c._id} className="border-t border-purple-100 hover:bg-purple-50">
                    <td className="py-2 px-4">{c.code}</td>
                    <td className="py-2 px-4">{c.title}</td>
                    <td className="py-2 px-4">{c.creditUnits}</td>
                    <td className="py-2 px-4 capitalize">{c.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow border border-purple-100 mt-6">
          <div className="p-4">
            <h3 className="text-lg font-medium text-purple-700 mb-2">Students</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="bg-purple-100 text-purple-700">
                  <tr>
                    <th className="py-2 px-4">Name</th>
                    <th className="py-2 px-4">Matric No</th>
                    <th className="py-2 px-4">Level</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s._id} className="border-t border-purple-100 hover:bg-purple-50">
                      <td className="py-2 px-4">{s.firstName} {s.lastName}</td>
                      <td className="py-2 px-4">{s.matricNumber}</td>
                      <td className="py-2 px-4">{s.level || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;


