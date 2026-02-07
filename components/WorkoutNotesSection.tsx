
import React, { useState } from 'react';
import { WorkoutNote } from '../types';

interface WorkoutNotesSectionProps {
  notes: WorkoutNote[];
  onAddNote: (note: string) => void;
  onToggleImportant: (noteId: string) => void;
}

const WorkoutNotesSection: React.FC<WorkoutNotesSectionProps> = ({ notes, onAddNote, onToggleImportant }) => {
  const [newNote, setNewNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.trim()) {
      onAddNote(newNote.trim());
      setNewNote('');
    }
  };

  return (
    <div className="bg-slate-900 rounded-3xl shadow-xl border border-slate-800 overflow-hidden">
      <div className="px-8 py-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
        <h3 className="font-bold text-white">Notas de Treino</h3>
        <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 uppercase tracking-widest">
          Diário do Treinador
        </span>
      </div>
      
      <div className="p-8 space-y-8">
        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Adicione uma nota sobre o treino de hoje..."
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none min-h-[100px]"
          />
          <button
            type="submit"
            disabled={!newNote.trim()}
            className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white p-2 rounded-xl transition-all shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </form>

        {/* Notes Timeline */}
        <div className="space-y-6">
          {notes.length > 0 ? (
            [...notes].sort((a, b) => {
              if (a.isImportant && !b.isImportant) return -1;
              if (!a.isImportant && b.isImportant) return 1;
              return new Date(b.date).getTime() - new Date(a.date).getTime();
            }).map((note) => (
              /* Usamos note.id + note.isImportant na key para forçar o React a remontar e disparar a animação CSS ao trocar o estado */
              <div key={note.id + note.isImportant} className="relative pl-8 group animate-highlight">
                <div className={`absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-slate-900 z-10 transition-colors ${note.isImportant ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'bg-indigo-500'}`}></div>
                <div className="absolute left-[5px] top-4 bottom-[-24px] w-[2px] bg-slate-800 last:hidden"></div>
                
                <div className={`p-5 rounded-2xl border transition-all duration-300 ${note.isImportant 
                  ? 'bg-amber-400/5 border-amber-500/30 shadow-[0_0_20px_rgba(251,191,36,0.05)]' 
                  : 'bg-slate-800/40 border-slate-800 group-hover:border-slate-700'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${note.isImportant ? 'text-amber-500' : 'text-slate-500'}`}>
                        {new Date(note.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                      </span>
                      {note.isImportant && (
                        <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 uppercase tracking-tighter">
                          Importante
                        </span>
                      )}
                    </div>
                    <button 
                      onClick={() => onToggleImportant(note.id)}
                      className={`p-1 rounded-lg transition-all transform active:scale-90 ${note.isImportant ? 'text-amber-400 bg-amber-400/10 rotate-0' : 'text-slate-600 hover:text-amber-400 hover:bg-slate-700'}`}
                      title={note.isImportant ? "Remover destaque" : "Marcar como importante"}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-500 ${note.isImportant ? 'scale-110' : 'scale-100'}`} viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  </div>
                  <p className={`${note.isImportant ? 'text-amber-100' : 'text-slate-300'} text-sm leading-relaxed`}>
                    {note.text}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-slate-500 text-sm italic">Nenhuma nota registrada para este aluno.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkoutNotesSection;
