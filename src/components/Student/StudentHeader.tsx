import React from 'react';
import { FaSearch, FaBell, FaUserCircle, FaCalendarAlt } from 'react-icons/fa';

interface StudentHeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  userName?: string;
}

const StudentHeader: React.FC<StudentHeaderProps> = ({ query, onQueryChange, userName }) => {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3 text-purple-700">
        <FaCalendarAlt />
        <span className="font-medium">{today}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-purple-400" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search results, sessions..."
            className="pl-9 pr-3 py-2 w-72 bg-white border border-purple-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <button className="p-2 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200" aria-label="Notifications">
          <FaBell />
        </button>
        <div className="flex items-center gap-2 text-purple-700">
          <FaUserCircle className="text-2xl" />
          <span className="hidden sm:block font-medium">{userName || 'Student'}</span>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;


