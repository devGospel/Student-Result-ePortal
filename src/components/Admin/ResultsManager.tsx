import React, { useEffect } from 'react';
import { useResult } from '@/hooks/useResult';

interface ResultsManagerProps {
  query: string;
}

const ResultsManager: React.FC<ResultsManagerProps> = ({ query }) => {
  const { results, listResults, createResult } = useResult();

  useEffect(() => { listResults(); }, [listResults]);

  return (
    <div className="bg-white rounded-xl shadow border border-purple-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-purple-700">Results</h1>
        <button onClick={() => createResult({ studentId: '000000000000000000000000', courseCode: '000000000000000000000000', score: 80, semester: 'First', session: '2024/2025' })} className="px-4 py-2 bg-purple-600 text-white rounded-md">Add Result</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-purple-100 text-purple-700">
            <tr>
              <th className="py-2 px-4">Session</th>
              <th className="py-2 px-4">Semester</th>
              <th className="py-2 px-4">Score</th>
              <th className="py-2 px-4">Grade</th>
            </tr>
          </thead>
          <tbody>
            {results
              .filter(r => `${r.session} ${r.semester} ${r.grade || ''}`.toLowerCase().includes(query.toLowerCase()))
              .map((r) => (
              <tr key={r._id} className="border-t border-purple-100 hover:bg-purple-50">
                <td className="py-2 px-4">{r.session}</td>
                <td className="py-2 px-4">{r.semester}</td>
                <td className="py-2 px-4">{r.score}</td>
                <td className="py-2 px-4">{r.grade || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsManager;


