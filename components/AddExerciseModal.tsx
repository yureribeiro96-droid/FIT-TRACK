
import React, { useState } from 'react';
import { AssignedExercise } from '../types';

interface AddExerciseModalProps {
  onClose: () => void;
  onSave: (exercise: AssignedExercise) => void;
}

const AddExerciseModal: React.FC<AddExerciseModalProps> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    prescription: '',
    focus: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.prescription) return;
    onSave({ 
      ...formData, 
      id: Math.random().toString(36).substr(2, 9) 
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 rounded-[2rem] border border-slate-800 w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-2xl font-black text-white">Adicionar Foco</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Nome do Exercício</label>
            <input 
              type="text" 
              placeholder="Ex: Agachamento Sumô"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Prescrição (Séries/Reps)</label>
            <input 
              type="text" 
              placeholder="Ex: 3 x 12 (descanso 60s)"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={formData.prescription}
              onChange={e => setFormData({ ...formData, prescription: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Objetivo / Dificuldade Alvo</label>
            <input 
              type="text" 
              placeholder="Ex: Mobilidade de Tornozelo"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={formData.focus}
              onChange={e => setFormData({ ...formData, focus: e.target.value })}
            />
          </div>
          
          <div className="pt-4 flex gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-6 py-4 border border-slate-700 text-slate-400 rounded-2xl hover:bg-slate-800 transition-all font-bold"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-4 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/40 font-bold"
            >
              Atribuir Exercício
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExerciseModal;
