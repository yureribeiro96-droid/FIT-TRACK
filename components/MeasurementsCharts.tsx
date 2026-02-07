
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ProgressRecord } from '../types';

interface MeasurementsChartsProps {
  data: ProgressRecord[];
}

const MeasurementsCharts: React.FC<MeasurementsChartsProps> = ({ data }) => {
  return (
    <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl border border-slate-800">
      <div className="mb-8">
        <p className="text-[10px] font-black text-amber-400 uppercase tracking-[0.2em] mb-1">Circunferências</p>
        <h3 className="text-xl font-extrabold text-white">Medidas Corporais (cm)</h3>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis dataKey="date" stroke="#475569" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis stroke="#475569" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} tickMargin={10} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)', color: '#fff' }}
            />
            <Legend verticalAlign="top" height={40} iconType="circle" />
            <Line 
              type="monotone" 
              dataKey="waist" 
              name="Cintura" 
              stroke="#f59e0b" 
              strokeWidth={4} 
              dot={{ r: 6, fill: '#f59e0b', strokeWidth: 3, stroke: '#0f172a' }} 
            />
            <Line 
              type="monotone" 
              dataKey="chest" 
              name="Tórax" 
              stroke="#0ea5e9" 
              strokeWidth={4} 
              dot={{ r: 6, fill: '#0ea5e9', strokeWidth: 3, stroke: '#0f172a' }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MeasurementsCharts;
