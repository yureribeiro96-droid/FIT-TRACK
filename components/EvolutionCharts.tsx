
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ProgressRecord } from '../types';

interface EvolutionChartsProps {
  data: ProgressRecord[];
}

const EvolutionCharts: React.FC<EvolutionChartsProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-0.5">Peso</p>
            <h3 className="text-sm font-black text-white">Curva de Massa</h3>
          </div>
        </div>
        <div className="h-48 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#475569" fontSize={8} fontWeight={700} tickLine={false} axisLine={false} tickFormatter={(val) => val.split('/')[0] + '/' + val.split('/')[1]} />
              <YAxis stroke="#475569" fontSize={8} fontWeight={700} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', fontSize: '10px' }}
              />
              <Area type="monotone" dataKey="weight" stroke="#6366f1" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
        <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mb-0.5">Composição</p>
        <h3 className="text-sm font-black text-white mb-6">BF% e Músculo</h3>
        <div className="h-48 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#475569" fontSize={8} fontWeight={700} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={8} fontWeight={700} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', fontSize: '10px' }} />
              <Line type="monotone" dataKey="bodyFat" name="BF%" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="muscleMass" name="Músc" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EvolutionCharts;
