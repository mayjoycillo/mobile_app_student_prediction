import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { exportHistoryCSV } from '../services/api';

export default function HistoryTable({ history }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHistory = history.filter(item => 
    item.prediction.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-card overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Prediction History</h2>
        <div className="flex space-x-3">
          <input
            type="text"
            placeholder="Search Labels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />
          <button 
            onClick={exportHistoryCSV}
            className="flex items-center space-x-1 px-3 py-2 bg-slate-800 text-white rounded-lg text-sm hover:bg-slate-700 transition"
          >
            <Download className="w-4 h-4" />
            <span>CSV</span>
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="text-xs uppercase bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">ID</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Prediction</th>
              <th className="px-4 py-3 rounded-tr-lg">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                  No records found.
                </td>
              </tr>
            ) : (
              filteredHistory.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-900">#{row.id}</td>
                  <td className="px-4 py-3">{new Date(row.timestamp).toLocaleTimeString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.prediction === 'At Risk' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {row.prediction}
                    </span>
                  </td>
                  <td className="px-4 py-3">{(row.confidence * 100).toFixed(1)}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
