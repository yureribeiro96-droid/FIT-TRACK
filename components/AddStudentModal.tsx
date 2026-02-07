
import React, { useState, useRef } from 'react';
import { uploadAvatar } from '../lib/supabase';

interface AddStudentModalProps {
  onClose: () => void;
  onSave: (studentData: {
    name: string;
    age: number;
    goal: string;
    startDate: string;
    photoUrl: string;
  }) => void;
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ onClose, onSave }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    goal: '',
    startDate: new Date().toLocaleDateString('pt-BR'),
    photoUrl: `https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop` // Default placeholder
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uploadedUrl = await uploadAvatar(file);
    if (uploadedUrl) {
      setFormData(prev => ({ ...prev, photoUrl: uploadedUrl }));
    } else {
      alert('Falha ao subir imagem. Verifique se o bucket "avatars" foi criado no Supabase.');
    }
    setIsUploading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.goal || isUploading) return;
    
    onSave({
      ...formData,
      age: parseInt(formData.age) || 0
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div>
            <h2 className="text-2xl font-black text-white">Novo Aluno</h2>
            <p className="text-xs text-slate-500 font-medium">Inicie uma nova jornada de transformação</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-800 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange} 
          />
          
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="shrink-0 flex flex-col items-center gap-3">
               <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                 <img src={formData.photoUrl} className="w-24 h-24 rounded-3xl object-cover border-2 border-slate-800 shadow-lg group-hover:opacity-75 transition-opacity" alt="Preview" />
                 {isUploading && (
                   <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 rounded-3xl">
                     <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                   </div>
                 )}
                 <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-1.5 rounded-xl border-2 border-slate-900 text-white shadow-lg">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                   </svg>
                 </div>
               </div>
               <button 
                 type="button"
                 onClick={() => fileInputRef.current?.click()}
                 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-indigo-300"
               >
                 Alterar Foto
               </button>
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5 pl-1">Nome Completo</label>
                <input 
                  type="text" 
                  placeholder="Ex: João Silva"
                  required
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5 pl-1">Idade</label>
                  <input 
                    type="number" 
                    placeholder="25"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700"
                    value={formData.age}
                    onChange={e => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5 pl-1">Data Início</label>
                  <input 
                    type="text" 
                    placeholder="DD/MM/AAAA"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700"
                    value={formData.startDate}
                    onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5 pl-1">Objetivo Principal</label>
            <input 
              type="text" 
              placeholder="Ex: Hipertrofia e Definição"
              required
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700"
              value={formData.goal}
              onChange={e => setFormData({ ...formData, goal: e.target.value })}
            />
          </div>
          
          <div className="pt-4 flex gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-6 py-4 bg-slate-800 text-slate-400 rounded-2xl hover:bg-slate-700 transition-all font-bold text-sm"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={isUploading}
              className={`flex-1 px-6 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-900/40 font-bold text-sm flex items-center justify-center gap-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isUploading ? 'Subindo Foto...' : 'Cadastrar Aluno'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
