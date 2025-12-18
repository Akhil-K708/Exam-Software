import React from 'react';
import Header from '../../components/common/Header';

const CandidateList = () => {
  const mockCandidates = [
    { id: 1, name: "Candidate 1", pan: "ABCDE1234F", status: "Pending" },
    { id: 2, name: "Candidate 2", pan: "XYZPQ9876G", status: "Verified" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Total Applications (Anasol Onboarding)</h2>
        <table className="w-full bg-white rounded-lg shadow overflow-hidden">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">PAN Number</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockCandidates.map(c => (
              <tr key={c.id} className="border-b">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.pan}</td>
                <td className="p-3 text-orange-600 font-bold">{c.status}</td>
                <td className="p-3">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Schedule Exam</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CandidateList;