
import React, { useState } from 'react';
import Logo from './Logo';
import { AdminCredentials } from '../types';

interface LoginScreenProps {
  onLogin: (email: string, pass: string) => void;
  adminCredentials: AdminCredentials;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, adminCredentials }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);
    
    // Simulando delay de rede para UX
    setTimeout(() => {
      if (email === adminCredentials.email && password === adminCredentials.password) {
        onLogin(email, password);
      } else {
        setError(true);
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 p-4">
      {/* Background Decorativo */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-10 text-center">
          <Logo className="h-12 mb-4 scale-125" isDark />
          <h2 className="text-2xl font-black text-white tracking-tight mt-4">Acesso Profissional</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Insira suas credenciais de treinador</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 pl-1">E-mail Profissional</label>
            <div className="relative">
              <input 
                type="email" 
                required
                placeholder="ex: voce@academia.com"
                className={`w-full px-5 py-4 bg-slate-950/50 border ${error ? 'border-red-500' : 'border-slate-800'} rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700`}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 pl-1">Senha de Acesso</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className={`w-full px-5 py-4 bg-slate-950/50 border ${error ? 'border-red-500' : 'border-slate-800'} rounded-2xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700`}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-red-400 text-xs font-bold text-center animate-shake">
              E-mail ou senha incorretos. Tente novamente.
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-indigo-900/20 active:scale-95 flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                Validando...
              </>
            ) : 'Entrar no Hub'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-xs">
            Esqueceu sua senha? <button className="text-indigo-400 font-bold hover:underline">Recuperar acesso</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
