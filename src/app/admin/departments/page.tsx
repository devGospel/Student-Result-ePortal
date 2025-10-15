'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import AdminSidebar from '@/components/Admin/AdminSidebar';
import AdminHeader from '@/components/Admin/AdminHeader';
import DepartmentsManager from '@/components/Admin/DepartmentsManager';

export default function AdminDepartmentsPage() {
  const { authState } = useAuth();
  const [query, setQuery] = useState('');

  return (
    <div className="flex">
      <AdminSidebar active="departments" />
      <main className="flex-1 p-6 bg-purple-50 min-h-screen">
        <AdminHeader query={query} onQueryChange={setQuery} userName={authState.user?.name} />
        <DepartmentsManager query={query} />
      </main>
    </div>
  );
}
