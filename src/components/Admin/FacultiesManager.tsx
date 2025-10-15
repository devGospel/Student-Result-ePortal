import React, { useEffect, useState } from 'react';
import { useFaculty } from '@/hooks/useFaculty';

interface FacultiesManagerProps {
  query: string;
}

const FacultiesManager: React.FC<FacultiesManagerProps> = ({ query }) => {
  const { faculties, listFaculties, createFaculty } = useFaculty();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dean, setDean] = useState('');

  useEffect(() => { listFaculties(); }, [listFaculties]);

  return (
    <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-purple-700">Faculties</h1>
        <button onClick={() => setShowForm((s) => !s)} className="px-4 py-2 bg-purple-600 text-white rounded-md">{showForm ? 'Close Form' : 'New Faculty'}</button>
      </div>
      {showForm && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const created = await createFaculty({ name, dean: dean || undefined });
            if (created) {
              setName('');
              setDean('');
              setShowForm(false);
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 bg-purple-50 border border-purple-100 p-4 rounded-lg"
        >
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Faculty Name" className="px-3 py-2 border border-purple-200 rounded-md" required />
          <input value={dean} onChange={(e) => setDean(e.target.value)} placeholder="Dean (optional)" className="px-3 py-2 border border-purple-200 rounded-md" />
          <div className="md:col-span-3">
            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-md">Create Faculty</button>
          </div>
        </form>
      )}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-purple-100 text-purple-700">
            <tr>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Dean</th>
            </tr>
          </thead>
          <tbody>
            {faculties
              .filter(f => f.name.toLowerCase().includes(query.toLowerCase()))
              .map((f) => (
              <tr key={f._id} className="border-t border-purple-100 hover:bg-purple-50">
                <td className="py-2 px-4">{f.name}</td>
                <td className="py-2 px-4">{f.dean || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacultiesManager;


