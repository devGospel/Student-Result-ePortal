import React from 'react';
import Link from 'next/link';
import { FaTachometerAlt, FaChartBar, FaBookOpen, FaSignOutAlt } from 'react-icons/fa';

interface StudentSidebarProps {
  onLogout?: () => void;
  active?: 'dashboard' | 'results' | 'courses';
}

const StudentSidebar: React.FC<StudentSidebarProps> = ({ onLogout, active = 'dashboard' }) => {
  const linkBase = 'flex items-center gap-3 px-4 py-2 rounded-md transition-colors';
  const isActive = (key: string) => key === active ? 'bg-purple-600 text-white' : 'text-purple-700 hover:bg-purple-100';

  return (
    <aside className="h-screen w-64 bg-purple-50 border-r border-purple-100 p-4 sticky top-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-purple-700">Student</h2>
        <p className="text-sm text-purple-500">Learning Portal</p>
      </div>
      <nav className="space-y-2">
        <Link className={`${linkBase} ${isActive('dashboard')}`} href="/student/dashboard">
          <FaTachometerAlt />
          <span>Dashboard</span>
        </Link>
        <Link className={`${linkBase} ${isActive('results')}`} href="/student/results">
          <FaChartBar />
          <span>My Results</span>
        </Link>
        <Link className={`${linkBase} ${isActive('courses')}`} href="/student/courses">
          <FaBookOpen />
          <span>My Courses</span>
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

export default StudentSidebar;
