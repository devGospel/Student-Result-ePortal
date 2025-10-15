'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import AdminSidebar from '@/components/Admin/AdminSidebar';
import AdminHeader from '@/components/Admin/AdminHeader';
import CoursesManager from '@/components/Admin/CoursesManager';

export default function AdminCoursesPage() {
  const { authState } = useAuth();
  const [query, setQuery] = useState('');

  return (
    <div className="flex">
      <AdminSidebar active="courses" />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <AdminHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />
        <CoursesManager query={query} />
      </main>
    </div>
  );
}
