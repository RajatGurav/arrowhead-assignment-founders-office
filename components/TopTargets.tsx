import React from 'react';
import { TopTargetDetail } from '../types';

interface TopTargetsProps {
  targets: TopTargetDetail[];
}

export const TopTargets: React.FC<TopTargetsProps> = ({ targets }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {targets.map((target, idx) => (
        <div 
          key={target.name} 
          className={`
            relative p-6 rounded-xl border transition-all duration-300
            ${idx === 0 
              ? 'bg-white border-blue-200 shadow-[0_4px_20px_rgba(37,99,235,0.1)] ring-1 ring-blue-100' 
              : 'bg-white border-slate-200 shadow-sm hover:shadow-md'}
          `}
        >
          <div className="flex justify-between items-start mb-4">
             <div className={`
               w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
               ${idx === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}
             `}>
               #{target.rank}
             </div>
             {idx === 0 && (
               <span className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wide rounded">Top Choice</span>
             )}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-4">{target.name}</h3>

          <ul className="space-y-3">
            {target.justificationPoints.map((point, pIdx) => (
              <li key={pIdx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                 <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${idx === 0 ? 'bg-blue-500' : 'bg-slate-300'}`}></span>
                 <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};