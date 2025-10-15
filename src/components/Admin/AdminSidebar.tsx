import React from 'react';
import Link from 'next/link';
import { FaTachometerAlt, FaUniversity, FaBook, FaUserGraduate, FaSignOutAlt } from 'react-icons/fa';

interface AdminSidebarProps {
  onLogout?: () => void;
  active?: 'dashboard' | 'departments' | 'courses' | 'students' | 'results' | 'faculties';
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ onLogout, active = 'dashboard' }) => {
  const linkBase = 'flex items-center gap-3 px-4 py-2 rounded-md transition-colors';
  const isActive = (key: string) => key === active ? 'bg-purple-600 text-white' : 'text-purple-700 hover:bg-purple-100';

  return (
    <aside className="h-screen w-64 bg-purple-50 border-r border-purple-100 p-4 sticky top-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-700">Admin</h2>
        <p className="text-sm text-purple-500">Management Console</p>
      </div>
      <nav className="space-y-2">
        <Link className={`${linkBase} ${isActive('dashboard')}`} href="/admin/dashboard">
          <FaTachometerAlt />
          <span>Dashboard</span>
        </Link>
        <Link className={`${linkBase} ${isActive('faculties')}`} href="/admin/faculties">
          <FaUniversity />
          <span>Faculties</span>
        </Link>
        <Link className={`${linkBase} ${isActive('departments')}`} href="/admin/departments">
          <FaUniversity />
          <span>Departments</span>
        </Link>
        <Link className={`${linkBase} ${isActive('courses')}`} href="/admin/courses">
          <FaBook />
          <span>Courses</span>
        </Link>
        <Link className={`${linkBase} ${isActive('students')}`} href="/admin/students">
          <FaUserGraduate />
          <span>Students</span>
        </Link>
        <Link className={`${linkBase} ${isActive('results')}`} href="/admin/results">
          <FaUserGraduate />
          <span>Results</span>
        </Link>
      </nav>
      <div className="mt-6 pt-6 border-t border-purple-100">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-purple-700 hover:bg-purple-100 rounded-md">
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
