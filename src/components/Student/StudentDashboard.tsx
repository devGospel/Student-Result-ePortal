'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useResult } from '@/hooks/useResult';
import StudentSidebar from './StudentSidebar';
import StudentHeader from './StudentHeader';
import { FaSearch } from 'react-icons/fa';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const StudentDashboard: React.FC = () => {
  const router = useRouter();
  const { authState, isAdmin, initializeAuth } = useAuth();
  const { results, listResultsByStudent } = useResult();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (!authState.isAuthenticated) return;
    if (isAdmin) router.replace('/admin/dashboard');
  }, [authState.isAuthenticated, isAdmin, router]);

  useEffect(() => {
    if (!authState.isAuthenticated || !authState.user) return;
    listResultsByStudent(authState.user.id);
  }, [authState.isAuthenticated, authState.user, listResultsByStudent]);

  const [query, setQuery] = useState('');

  const filteredResults = useMemo(() => {
    const q = query.toLowerCase();
    return results.filter((r) => `${r.session} ${r.semester} ${r.grade || ''}`.toLowerCase().includes(q));
  }, [results, query]);

  const barData = {
    labels: filteredResults.map((r) => `${r.session} ${r.semester}`),
    datasets: [
      {
        label: 'Scores',
        data: filteredResults.map((r) => r.score),
        backgroundColor: '#7c3aed',
      },
    ],
  };

  return (
    <div className="flex">
      <StudentSidebar />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <StudentHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <h3 className="text-lg font-medium text-purple-700 mb-4">Performance Overview</h3>
            <Bar data={barData} />
          </div>
          <div className="bg-white rounded-xl shadow p-4 border border-purple-100">
            <h3 className="text-lg font-medium text-purple-700 mb-2">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-purple-50 border border-purple-100 rounded-md p-3 text-purple-700">
                <p className="text-sm">Attempts</p>
                <p className="text-2xl font-semibold">{results.length}</p>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-md p-3 text-purple-700">
                <p className="text-sm">Avg Score</p>
                <p className="text-2xl font-semibold">{results.length ? Math.round(results.reduce((a, b) => a + b.score, 0) / results.length) : 0}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow border border-purple-100">
          <div className="flex items-center justify-between p-4">
            <h3 className="text-lg font-medium text-purple-700">My Results</h3>
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-purple-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search session, semester, grade..."
                className="pl-9 pr-3 py-2 border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-purple-100 text-purple-700">
                <tr>
                  <th className="py-2 px-4">Session</th>
                  <th className="py-2 px-4">Semester</th>
                  <th className="py-2 px-4">Score</th>
                  <th className="py-2 px-4">Grade</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((r) => (
                  <tr key={r._id} className="border-t border-purple-100 hover:bg-purple-50">
                    <td className="py-2 px-4">{r.session}</td>
                    <td className="py-2 px-4">{r.semester}</td>
                    <td className="py-2 px-4">{r.score}</td>
                    <td className="py-2 px-4">{r.grade || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;


