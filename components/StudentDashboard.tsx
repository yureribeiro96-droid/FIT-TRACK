
import React from 'react';
import { Student } from '../types';
import EvolutionCharts from './EvolutionCharts';
import MeasurementsCharts from './MeasurementsCharts';

interface StudentDashboardProps {
  student: Student;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student }) => {
  const latestRecord = student.progressHistory[student.progressHistory.length - 1];
  const firstRecord = student.progressHistory[0];
  // Calculate raw numeric difference for logical comparisons
  const diffValue = latestRecord.weight - firstRecord.weight;
  // Format the difference for display
  const weightDiff = diffValue.toFixed(1);

  const importantNotes = student.workoutNotes.filter(n => n.isImportant);
  const focusExercises = student.assignedExercises || [];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col items-center text-center gap-5 bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
        <img src={student.photoUrl} className="w-24 h-24 rounded-2xl object-cover border-4 border-slate-800 shadow-2xl" alt={student.name} />
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-white">Olá, {student.name.split(' ')[0]}!</h1>
          <p className="text-xs text-slate-400 font-medium tracking-tight">Focado em <span className="text-indigo-400 font-bold">{student.goal}</span></p>
        </div>
        
        <div className="w-full grid grid-cols-2 gap-3 mt-2">
          <div className="px-4 py-3 bg-slate-950/50 rounded-2xl border border-slate-800">
             <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block mb-0.5">Peso Atual</span>
             <span className="text-lg font-black text-white">{latestRecord.weight} kg</span>
          </div>
          <div className="px-4 py-3 bg-slate-950/50 rounded-2xl border border-slate-800">
             <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block mb-0.5">Evolução</span>
             {/* Use diffValue for numeric checks to avoid string/number operator error */}
             <span className={`text-lg font-black ${diffValue <= 0 ? 'text-emerald-400' : 'text-indigo-400'}`}>
               {diffValue > 0 ? `+${weightDiff}` : weightDiff} kg
             </span>
          </div>
        </div>
      </div>

      {/* Focus Missions - Horizontal Scroll on small screens if many */}
      {focusExercises.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4 px-1">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Sua Missões de Superação</h3>
          </div>
          <div className="space-y-4">
            {focusExercises.map(ex => (
              <div key={ex.id} className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-black text-white">{ex.name}</h4>
                  <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{ex.prescription}</span>
                </div>
                <p className="text-xs text-slate-400 leading-tight italic">"{ex.focus}"</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-8">
        {/* Recados */}
        {importantNotes.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Recados Importantes</h3>
            <div className="space-y-3">
              {importantNotes.map(note => (
                <div key={note.id} className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
                  <p className="text-slate-300 text-sm leading-snug">{note.text}</p>
                  <span className="text-[8px] font-bold text-amber-500/60 uppercase mt-2 block">{new Date(note.date).toLocaleDateString('pt-BR')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charts - stacked on mobile */}
        <div className="space-y-6">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Progresso Visual</h3>
          <EvolutionCharts data={student.progressHistory} />
          <MeasurementsCharts data={student.progressHistory} />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
