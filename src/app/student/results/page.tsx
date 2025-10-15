'use client';

import React, { useEffect, useState } from 'react';
import StudentSidebar from '@/components/Student/StudentSidebar';
import StudentHeader from '@/components/Student/StudentHeader';
import { useAuth } from '@/hooks/useAuth';
import { useResult } from '@/hooks/useResult';

export default function StudentResultsPage() {
  const { authState } = useAuth();
  const { results, listResultsByStudent } = useResult();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (authState.user) listResultsByStudent(authState.user.id);
  }, [authState.user, listResultsByStudent]);

  return (
    <div className="flex">
      <StudentSidebar active="results" />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <StudentHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />
        <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
          <h1 className="text-2xl font-semibold text-purple-700 mb-4">My Results</h1>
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
                {results
                  .filter(r => `${r.session} ${r.semester} ${r.grade || ''}`.toLowerCase().includes(query.toLowerCase()))
                  .map((r) => (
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
}


