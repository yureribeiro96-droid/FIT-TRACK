
import React from 'react';
import { Student } from '../types';

interface PortfolioViewProps {
  students: Student[];
}

const PortfolioView: React.FC<PortfolioViewProps> = ({ students }) => {
  // Cálculos de impacto para venda
  const totalWeightLost = students.reduce((acc, s) => {
    if (s.progressHistory.length < 2) return acc;
    const initial = s.progressHistory[0].weight;
    const latest = s.progressHistory[s.progressHistory.length - 1].weight;
    const diff = initial - latest;
    return diff > 0 ? acc + diff : acc;
  }, 0);

  const totalMuscleGained = students.reduce((acc, s) => {
    if (s.progressHistory.length < 2) return acc;
    const initial = s.progressHistory[0].muscleMass;
    const latest = s.progressHistory[s.progressHistory.length - 1].muscleMass;
    const diff = latest - initial;
    return diff > 0 ? acc + diff : acc;
  }, 0);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tighter">
          RESULTADOS <span className="text-indigo-500">REAIS.</span>
        </h1>
        <p className="text-slate-400 font-medium max-w-xl mx-auto text-sm sm:text-base">
          Metodologia baseada em dados, monitoramento contínuo e tecnologia de ponta para transformar seu corpo.
        </p>
      </div>

      {/* Impact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-emerald-600/20 to-slate-900 p-8 rounded-[2.5rem] border border-emerald-500/20 text-center">
          <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-2">Impacto do Time</p>
          <p className="text-5xl font-black text-white mb-2">{totalWeightLost.toFixed(1)}kg</p>
          <p className="text-slate-400 text-sm font-bold">Eliminados pelos meus alunos</p>
        </div>
        <div className="bg-gradient-to-br from-indigo-600/20 to-slate-900 p-8 rounded-[2.5rem] border border-indigo-500/20 text-center">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-2">Construção de Shape</p>
          <p className="text-5xl font-black text-white mb-2">{totalMuscleGained.toFixed(1)}kg</p>
          <p className="text-slate-400 text-sm font-bold">De massa muscular conquistada</p>
        </div>
      </div>

      {/* Case Studies / Students */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-white pl-2">Transformações em Curso</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.filter(s => s.status === 'active').slice(0, 6).map(student => (
            <div key={student.id} className="bg-slate-900/50 rounded-3xl border border-slate-800 p-6 flex items-center gap-4">
              <img src={student.photoUrl} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-700" alt="" />
              <div>
                <p className="text-white font-black text-sm">{student.name.split(' ')[0]}</p>
                <p className="text-indigo-400 text-[10px] font-bold uppercase">{student.goal}</p>
                <div className="flex gap-1 mt-1">
                  {[1,2,3,4,5].map(star => (
                    <svg key={star} className="h-2.5 w-2.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sales CTA */}
      <div className="bg-indigo-600 p-10 rounded-[3rem] text-center space-y-6 shadow-2xl shadow-indigo-900/40">
        <h3 className="text-3xl font-black text-white leading-tight">Quer fazer parte desse time de elite?</h3>
        <p className="text-indigo-100 font-medium max-w-md mx-auto">
          Minha consultoria usa inteligência artificial para garantir que você nunca treine no escuro. Resultados previsíveis e monitorados.
        </p>
        <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:scale-105 transition-transform">
          Começar Minha Evolução
        </button>
      </div>
    </div>
  );
};

export default PortfolioView;
