'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import AdminSidebar from '@/components/Admin/AdminSidebar';
import AdminHeader from '@/components/Admin/AdminHeader';
import StudentsManager from '@/components/Admin/StudentsManager';

export default function AdminStudentsPage() {
  const { authState } = useAuth();
  const [query, setQuery] = useState('');

  return (
    <div className="flex">
      <AdminSidebar active="students" />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <AdminHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />
        <StudentsManager query={query} />
      </main>
    </div>
  );
}
