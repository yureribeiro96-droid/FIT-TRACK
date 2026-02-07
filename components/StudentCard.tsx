
import React from 'react';
import { Student } from '../types';

interface StudentCardProps {
  student: Student;
  onClick: () => void;
  active?: boolean;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onClick, active }) => {
  const latestProgress = student.progressHistory[student.progressHistory.length - 1];

  return (
    <button 
      onClick={onClick}
      className={`w-full text-left p-3.5 rounded-2xl transition-all flex items-center gap-3 border-2 
        ${active 
          ? 'bg-slate-800 border-indigo-500 shadow-xl' 
          : 'bg-transparent border-transparent hover:bg-slate-800/40 active:bg-slate-800'
        }`}
    >
      <div className="relative shrink-0">
        <img 
          src={student.photoUrl} 
          alt={student.name} 
          className={`w-11 h-11 rounded-xl object-cover border-2 
            ${active ? 'border-indigo-500' : 'border-slate-700'}`}
        />
        <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-slate-900 
          ${student.status === 'active' ? 'bg-emerald-500' : 'bg-slate-600'}`}></div>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className={`font-bold text-sm truncate ${active ? 'text-white' : 'text-slate-300'}`}>
          {student.name}
        </h3>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[9px] font-black text-slate-500 uppercase truncate max-w-[80px]">
            {student.goal}
          </span>
          <span className="text-[9px] font-bold text-indigo-400">
            {latestProgress?.weight}kg
          </span>
        </div>
      </div>
    </button>
  );
};

export default StudentCard;
