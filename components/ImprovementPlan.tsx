
import React from 'react';
import { AssignedExercise } from '../types';

interface ImprovementPlanProps {
  exercises: AssignedExercise[];
  onAddClick: () => void;
  onRemove: (id: string) => void;
}

const ImprovementPlan: React.FC<ImprovementPlanProps> = ({ exercises, onAddClick, onRemove }) => {
  return (
    <div className="bg-slate-900 rounded-[2rem] border border-slate-800 shadow-xl overflow-hidden">
      <div className="px-8 py-6 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <div>
          <h3 className="font-black text-white text-lg">Plano de Melhoria Localizada</h3>
          <p className="text-xs text-slate-500 font-medium">Exercícios para corrigir fraquezas específicas</p>
        </div>
        <button 
          onClick={onAddClick}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Novo Foco
        </button>
      </div>

      <div className="p-8">
        {exercises.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exercises.map(ex => (
              <div key={ex.id} className="group p-5 bg-slate-800/40 border border-slate-800 rounded-2xl hover:border-emerald-500/30 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <button 
                    onClick={() => onRemove(ex.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-red-500 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <h4 className="font-bold text-slate-100 mb-1">{ex.name}</h4>
                <p className="text-xs text-indigo-400 font-bold mb-3">{ex.prescription}</p>
                <div className="pt-3 border-t border-slate-700/50">
                   <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest block mb-1">Motivo do Foco</span>
                   <p className="text-xs text-slate-400 italic">"{ex.focus}"</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-3xl">
            <p className="text-slate-500 text-sm">Nenhum exercício de correção atribuído.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImprovementPlan;
