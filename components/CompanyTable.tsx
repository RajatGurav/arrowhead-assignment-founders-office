import React, { useState } from 'react';
import { Company } from '../types';

interface CompanyTableProps {
  companies: Company[];
}

export const CompanyTable: React.FC<CompanyTableProps> = ({ companies }) => {
  const [filter, setFilter] = useState('');

  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(filter.toLowerCase()) || 
    c.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
        <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Filter companies..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block pl-10 p-2.5 transition-all"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>
      
      <div className="overflow-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0 border-b border-slate-200">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold w-16">Rank</th>
              <th scope="col" className="px-6 py-3 font-semibold">Company</th>
              <th scope="col" className="px-6 py-3 font-semibold">Category</th>
              <th scope="col" className="px-6 py-3 font-semibold">Score</th>
              <th scope="col" className="px-6 py-3 font-semibold">Driver</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCompanies.map((company) => (
              <tr key={company.rank} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">#{company.rank}</td>
                <td className="px-6 py-4 font-semibold text-slate-900">{company.name}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                    {company.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{company.score}</span>
                    <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-slate-900 rounded-full"
                        style={{ width: `${company.score}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500 max-w-[200px] truncate" title={company.keyFactor}>{company.keyFactor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};