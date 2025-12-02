import React from 'react';
import { FrameworkCriterion } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface FrameworkDisplayProps {
  framework: FrameworkCriterion[];
}

const COLORS = ['#2563eb', '#64748b', '#94a3b8', '#cbd5e1', '#0f172a'];

export const FrameworkDisplay: React.FC<FrameworkDisplayProps> = ({ framework }) => {
  // Normalize weights: if the AI returns decimal (e.g., 0.35), convert to integer (35).
  // Otherwise keep it as is.
  const normalizedData = framework.map(item => ({
    ...item,
    weight: item.weight <= 1 ? Math.round(item.weight * 100) : item.weight
  }));

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
      <div className="flex flex-col gap-6">
        <div className="w-full h-48">
           <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={normalizedData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="weight"
                stroke="none"
              >
                {normalizedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => `${value}%`}
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ color: '#0f172a', fontSize: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          {normalizedData.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div 
                className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" 
                style={{ backgroundColor: COLORS[idx % COLORS.length] }} 
              />
              <div>
                <p className="font-semibold text-sm text-slate-900 flex justify-between w-full">
                  {item.name} 
                  <span className="text-xs font-mono text-slate-400">{item.weight}%</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};