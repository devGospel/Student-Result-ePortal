import React, { useEffect } from 'react';
import { useStudent } from '@/hooks/useStudent';

interface StudentsManagerProps {
  query: string;
}

const StudentsManager: React.FC<StudentsManagerProps> = ({ query }) => {
  const { students, listStudents, createStudent } = useStudent();

  useEffect(() => { listStudents(); }, [listStudents]);

  return (
    <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-purple-700">Students</h1>
        <button onClick={() => createStudent({ studentId: `S${100 + students.length}`, matricNumber: `M${100 + students.length}`, firstName: 'New', lastName: 'Student', cgpa: 4.0, department: '000000000000000000000000' })} className="px-4 py-2 bg-purple-600 text-white rounded-md">Add Student</button>
      </div>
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
            {students
              .filter(s => `${s.firstName} ${s.lastName} ${s.matricNumber}`.toLowerCase().includes(query.toLowerCase()))
              .map((s) => (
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
  );
};

export default StudentsManager;


