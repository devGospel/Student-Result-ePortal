import React, { useEffect, useState } from 'react';
import { useDepartment } from '@/hooks/useDepartment';
import { useFaculty } from '@/hooks/useFaculty';

interface DepartmentsManagerProps {
  query: string;
}

const DepartmentsManager: React.FC<DepartmentsManagerProps> = ({ query }) => {
  const { departments, listDepartments, createDepartment } = useDepartment();
  const { faculties, listFaculties, createFaculty } = useFaculty();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    faculty: '',
    headOfDepartment: '',
  });

  useEffect(() => { listDepartments(); listFaculties(); }, [listDepartments, listFaculties]);

  return (
    <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-purple-700">Departments</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowForm((s) => !s)} className="px-4 py-2 bg-purple-600 text-white rounded-md">{showForm ? 'Close Form' : 'New Department'}</button>
          <button onClick={() => createFaculty({ name: `Faculty ${faculties.length + 1}` })} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md border border-purple-200">Quick Add Faculty</button>
        </div>
      </div>
      {showForm && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const created = await createDepartment({
              name: formData.name,
              faculty: formData.faculty,
              headOfDepartment: formData.headOfDepartment,
            });
            if (created) {
              setFormData({ name: '', faculty: '', headOfDepartment: '' });
              setShowForm(false);
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 bg-purple-50 border border-purple-100 p-4 rounded-lg"
        >
          <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Department Name" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <select value={formData.faculty} onChange={(e) => setFormData({ ...formData, faculty: e.target.value })} className="px-3 py-2 border border-purple-200 rounded-md" required>
            <option value="">Select Faculty</option>
            {faculties.map((f) => (
              <option key={f._id} value={f._id}>{f.name}</option>
            ))}
          </select>
          <input value={formData.headOfDepartment} onChange={(e) => setFormData({ ...formData, headOfDepartment: e.target.value })} placeholder="Head of Department" className="px-3 py-2 border border-purple-200 rounded-md" />
          <div className="md:col-span-3">
            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-md">Create Department</button>
          </div>
        </form>
      )}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-purple-100 text-purple-700">
            <tr>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Faculty</th>
              <th className="py-2 px-4">HOD</th>
            </tr>
          </thead>
          <tbody>
            {departments
              .filter(d => d.name.toLowerCase().includes(query.toLowerCase()))
              .map((d) => (
              <tr key={d._id} className="border-t border-purple-100 hover:bg-purple-50">
                <td className="py-2 px-4">{d.name}</td>
                <td className="py-2 px-4">{d.faculty || '-'}</td>
                <td className="py-2 px-4">{d.headOfDepartment || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DepartmentsManager;


