
import React from 'react';

interface DeleteConfirmationModalProps {
  studentName: string;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ studentName, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 rounded-[2rem] border border-slate-800 w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-8 text-center">
          <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 border border-red-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <h3 className="text-2xl font-black text-white mb-3">Excluir Aluno?</h3>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            Você tem certeza que deseja excluir <strong>{studentName}</strong>? Esta ação não pode ser desfeita e todos os dados de evolução serão perdidos.
          </p>
          <div className="flex flex-col gap-3">
            <button 
              onClick={onConfirm}
              className="w-full px-6 py-4 bg-red-600 text-white rounded-2xl hover:bg-red-500 transition-all shadow-xl shadow-red-900/20 font-bold"
            >
              Sim, Excluir Aluno
            </button>
            <button 
              onClick={onClose}
              className="w-full px-6 py-4 bg-slate-800 text-slate-300 rounded-2xl hover:bg-slate-700 transition-all font-bold"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
