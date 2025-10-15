'use client';

import React, { useEffect, useState } from 'react';
import StudentSidebar from '@/components/Student/StudentSidebar';
import StudentHeader from '@/components/Student/StudentHeader';
import { useAuth } from '@/hooks/useAuth';
import { useCourse } from '@/hooks/useCourse';

export default function StudentCoursesPage() {
  const { authState } = useAuth();
  const { courses, listCourses } = useCourse();
  const [query, setQuery] = useState('');

  useEffect(() => { listCourses(); }, [listCourses]);

  return (
    <div className="flex">
      <StudentSidebar active="courses" />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <StudentHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />
        <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
          <h1 className="text-2xl font-semibold text-purple-700 mb-4">My Courses</h1>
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
                {courses
                  .filter(c => `${c.code} ${c.title}`.toLowerCase().includes(query.toLowerCase()))
                  .map((c) => (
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
      </main>
    </div>
  );
}


