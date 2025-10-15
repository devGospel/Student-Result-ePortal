import React, { useEffect, useState } from 'react';
import { useCourse } from '@/hooks/useCourse';

interface CoursesManagerProps {
  query: string;
}

const CoursesManager: React.FC<CoursesManagerProps> = ({ query }) => {
  const { courses, listCourses, createCourse } = useCourse();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    title: '',
    creditUnits: 3,
    type: 'core' as 'core' | 'elective',
    department: '',
    level: 100,
  });

  useEffect(() => { listCourses(); }, [listCourses]);

  return (
    <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-purple-700">Courses</h1>
        <button onClick={() => setShowForm((s) => !s)} className="px-4 py-2 bg-purple-600 text-white rounded-md">{showForm ? 'Close Form' : 'New Course'}</button>
      </div>
      {showForm && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const created = await createCourse({
              code: formData.code,
              title: formData.title,
              creditUnits: Number(formData.creditUnits),
              type: formData.type,
              department: formData.department,
              level: Number(formData.level),
            });
            if (created) {
              setFormData({ code: '', title: '', creditUnits: 3, type: 'core', department: '', level: 100 });
              setShowForm(false);
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 bg-purple-50 border border-purple-100 p-4 rounded-lg"
        >
          <input value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} placeholder="Code (e.g., CS101)" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Title" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <input type="number" value={formData.creditUnits} onChange={(e) => setFormData({ ...formData, creditUnits: Number(e.target.value) })} placeholder="Units" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value as 'core' | 'elective' })} className="px-3 py-2 border border-purple-200 rounded-md">
            <option value="core">Core</option>
            <option value="elective">Elective</option>
          </select>
          <input value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} placeholder="Department ObjectId" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <input type="number" value={formData.level} onChange={(e) => setFormData({ ...formData, level: Number(e.target.value) })} placeholder="Level" className="px-3 py-2 border border-purple-200 rounded-md" />
          <div className="md:col-span-3">
            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-md">Create Course</button>
          </div>
        </form>
      )}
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
  );
};

export default CoursesManager;


