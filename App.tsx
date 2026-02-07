
import React, { useState, useMemo, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Student, ProgressRecord, WorkoutNote, UserRole, AssignedExercise, AdminCredentials, TabType } from './types';
import StudentCard from './components/StudentCard';
import EvolutionCharts from './components/EvolutionCharts';
import MeasurementsCharts from './components/MeasurementsCharts';
import AddRecordModal from './components/AddRecordModal';
import AddExerciseModal from './components/AddExerciseModal';
import AddStudentModal from './components/AddStudentModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import DashboardStats from './components/DashboardStats';
import Logo from './components/Logo';
import WorkoutNotesSection from './components/WorkoutNotesSection';
import ImprovementPlan from './components/ImprovementPlan';
import StudentDashboard from './components/StudentDashboard';
import LoginScreen from './components/LoginScreen';
import SettingsSection from './components/SettingsSection';
import PortfolioView from './components/PortfolioView';
import { analyzeStudentProgress } from './services/geminiService';
import { supabase } from './lib/supabase';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminCredentials, setAdminCredentials] = useState<AdminCredentials>({
    email: 'admin@fittrack.com',
    password: 'admin123'
  });
  const [role, setRole] = useState<UserRole>('admin');
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  
  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [isAddingExercise, setIsAddingExercise] = useState(false);
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const [isEditingStudent, setIsEditingStudent] = useState(false);
  const [editStudentData, setEditStudentData] = useState({ goal: '', age: 0, startDate: '' });
  
  const [isEditingGeneralNotes, setIsEditingGeneralNotes] = useState(false);
  const [tempGeneralNotes, setTempGeneralNotes] = useState('');

  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setIsAuthenticated(true);
        fetchStudents();
      } else {
        setIsLoading(false);
      }
    };
    checkUser();
  }, []);

  const fetchStudents = async () => {
    setIsLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    const { data, error } = await supabase
      .from('students')
      .select(`
        *,
        progress_records (*),
        workout_notes (*),
        assigned_exercises (*)
      `)
      .eq('trainer_id', session?.user?.id);

    if (error) {
      console.error('Erro ao buscar alunos:', error);
    } else if (data) {
      const formattedStudents: Student[] = data.map((s: any) => ({
        id: s.id,
        name: s.name,
        age: s.age,
        photoUrl: s.photo_url || 'https://via.placeholder.com/150',
        goal: s.goal,
        startDate: s.start_date,
        status: s.status,
        generalNotes: s.general_notes || '',
        progressHistory: (s.progress_records || []).map((p: any) => ({
          id: p.id,
          date: p.date,
          weight: Number(p.weight),
          bodyFat: Number(p.body_fat),
          muscleMass: Number(p.muscle_mass),
          waist: Number(p.waist),
          chest: Number(p.chest),
          notes: p.notes
        })).sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime()),
        workoutNotes: (s.workout_notes || []).map((n: any) => ({
          id: n.id,
          date: n.date,
          text: n.text,
          isImportant: n.is_important
        })),
        assignedExercises: s.assigned_exercises || []
      }));
      setStudents(formattedStudents);
    }
    setIsLoading(false);
  };

  const selectedStudent = useMemo(() => {
    if (role === 'student') {
       return students.find(s => s.id === selectedStudentId) || students[0] || null;
    }
    return students.find(s => s.id === selectedStudentId) || null;
  }, [students, selectedStudentId, role]);

  const handleExportPDF = async () => {
    if (!reportRef.current || !selectedStudent) return;
    
    setIsExporting(true);
    await new Promise(r => setTimeout(r, 500));
    
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#020617',
        ignoreElements: (el) => el.classList.contains('no-export')
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`Consultoria_${selectedStudent.name.replace(' ', '_')}.pdf`);
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      alert('Erro ao gerar relatório.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSaveGeneralNotes = async () => {
    if (!selectedStudentId) return;
    
    const { error } = await supabase
      .from('students')
      .update({ general_notes: tempGeneralNotes })
      .eq('id', selectedStudentId);

    if (error) {
      alert('Erro ao salvar observações');
    } else {
      setStudents(prev => prev.map(s => s.id === selectedStudentId ? { ...s, generalNotes: tempGeneralNotes } : s));
      setIsEditingGeneralNotes(false);
    }
  };

  const handleLogin = async (email: string, pass: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) {
      alert('Erro de login: ' + error.message);
    } else {
      setIsAuthenticated(true);
      fetchStudents();
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setSelectedStudentId(null);
    setRole('admin');
  };

  const handleAddStudent = async (studentData: any) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { error } = await supabase
      .from('students')
      .insert({
        name: studentData.name,
        age: studentData.age,
        goal: studentData.goal,
        start_date: studentData.startDate,
        photo_url: studentData.photoUrl,
        trainer_id: session.user.id
      });

    if (error) {
      alert('Erro ao criar aluno: ' + error.message);
    } else {
      await fetchStudents();
      setIsAddingStudent(false);
    }
  };

  const handleAddRecord = async (record: ProgressRecord) => {
    if (!selectedStudentId) return;

    const { error } = await supabase
      .from('progress_records')
      .insert({
        student_id: selectedStudentId,
        date: record.date,
        weight: record.weight,
        body_fat: record.bodyFat,
        muscle_mass: record.muscleMass,
        waist: record.waist,
        chest: record.chest,
        notes: record.notes
      });

    if (error) {
      alert('Erro ao salvar registro: ' + error.message);
    } else {
      await fetchStudents();
      setIsAddingRecord(false);
      setAiAnalysis(null);
    }
  };

  const handleAddExercise = async (exercise: AssignedExercise) => {
    if (!selectedStudentId) return;

    const { error } = await supabase
      .from('assigned_exercises')
      .insert({
        student_id: selectedStudentId,
        name: exercise.name,
        prescription: exercise.prescription,
        focus: exercise.focus
      });

    if (error) {
      alert('Erro ao adicionar exercício: ' + error.message);
    } else {
      await fetchStudents();
      setIsAddingExercise(false);
    }
  };

  const handleRemoveExercise = async (exId: string) => {
    const { error } = await supabase
      .from('assigned_exercises')
      .delete()
      .eq('id', exId);

    if (error) {
      alert('Erro ao remover: ' + error.message);
    } else {
      await fetchStudents();
    }
  };

  const handleAddWorkoutNote = async (text: string) => {
    if (!selectedStudentId) return;

    const { error } = await supabase
      .from('workout_notes')
      .insert({
        student_id: selectedStudentId,
        text,
        is_important: false
      });

    if (error) {
      alert('Erro ao salvar nota: ' + error.message);
    } else {
      await fetchStudents();
    }
  };

  const handleToggleImportantNote = async (noteId: string) => {
    if (!selectedStudentId) return;
    const note = selectedStudent?.workoutNotes.find(n => n.id === noteId);
    if (!note) return;

    const { error } = await supabase
      .from('workout_notes')
      .update({ is_important: !note.isImportant })
      .eq('id', noteId);

    if (error) {
       console.error(error);
    } else {
       await fetchStudents();
    }
  };

  const handleDeleteStudent = async () => {
    if (!selectedStudentId) return;
    
    const { error } = await supabase
      .from('students')
      .delete()
      .eq('id', selectedStudentId);

    if (error) {
      alert('Erro ao excluir aluno: ' + error.message);
    } else {
      setStudents(prev => prev.filter(s => s.id !== selectedStudentId));
      setSelectedStudentId(null);
      setIsConfirmingDelete(false);
    }
  };

  const runAiAnalysis = async () => {
    if (!selectedStudent) return;
    setIsAnalyzing(true);
    setAiAnalysis(null);
    try {
      const result = await analyzeStudentProgress(selectedStudent);
      setAiAnalysis(result);
    } catch (err) {
      setAiAnalysis("Falha ao analisar progresso.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleStudentSelect = (id: string) => {
    setSelectedStudentId(id);
    setIsSidebarOpen(false);
    setIsEditingStudent(false);
    setIsEditingGeneralNotes(false);
    if (id) {
       setActiveTab('overview');
       const student = students.find(s => s.id === id);
       setTempGeneralNotes(student?.generalNotes || '');
    } else {
       setActiveTab('overview');
    }
    setAiAnalysis(null);
  };

  if (isLoading && !isAuthenticated) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-950">
        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Sincronizando Banco...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} adminCredentials={adminCredentials} />;
  }

  return (
    <div className="h-screen w-screen flex bg-slate-950 text-slate-100 selection:bg-indigo-500/30 overflow-hidden">
      
      {role === 'admin' && (
        <>
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] lg:hidden" 
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
          
          <aside className={`fixed lg:sticky top-0 bottom-0 left-0 w-[280px] sm:w-80 flex flex-col bg-slate-900 border-r border-slate-800 z-[70] transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
            <div className="p-6 h-full flex flex-col">
              <Logo className="mb-8 scale-100 origin-left" isDark />
              
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="mb-6 space-y-1">
                  <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 pl-2">Geral</h2>
                  <button 
                    onClick={() => handleStudentSelect('')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold text-sm ${!selectedStudentId && activeTab === 'overview' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeWidth={2}/></svg>
                    Painel Principal
                  </button>
                  <button 
                    onClick={() => { setSelectedStudentId(null); setActiveTab('portfolio'); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold text-sm ${activeTab === 'portfolio' ? 'bg-amber-500 text-white shadow-lg shadow-amber-900/20' : 'text-slate-400 hover:bg-slate-800'}`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeWidth={2.5}/></svg>
                    Portfólio de Vendas
                  </button>
                  <button 
                    onClick={() => { setActiveTab('settings'); setSelectedStudentId(null); setIsSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold text-sm ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeWidth={2}/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeWidth={2}/></svg>
                    Configurações
                  </button>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4 pl-2 pr-2">
                    <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Meus Alunos</h2>
                    <button onClick={() => setIsAddingStudent(true)} className="p-1 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 rounded-lg transition-all">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4v16m8-8H4" strokeWidth={3}/></svg>
                    </button>
                  </div>
                  <div className="space-y-1">
                    {students.map(student => (
                      <StudentCard 
                        key={student.id} 
                        student={student} 
                        active={selectedStudentId === student.id}
                        onClick={() => handleStudentSelect(student.id)} 
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-slate-800 bg-slate-900/50">
                 <button onClick={() => { setRole('student'); setIsSidebarOpen(false); }} disabled={students.length === 0} className="w-full mb-4 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-300 active:bg-indigo-600 transition-all disabled:opacity-50">
                    Simular Visão do Aluno
                 </button>
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-lg">TP</div>
                   <div className="flex-1 min-w-0">
                     <p className="text-xs font-bold text-slate-100 truncate">Treinador Hub</p>
                     <p className="text-[8px] text-indigo-400 font-bold uppercase tracking-widest">Database Ativo</p>
                   </div>
                 </div>
              </div>
            </div>
          </aside>
        </>
      )}

      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 h-full overflow-hidden">
        <header className="shrink-0 bg-slate-950/80 glass border-b border-slate-800 px-4 sm:px-6 py-3 flex justify-between items-center z-40 h-16">
          <div className="flex items-center gap-3">
             {role === 'admin' && (
               <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-400 lg:hidden rounded-xl transition-all">
                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth={2}/></svg>
               </button>
             )}
             <div className={role === 'admin' ? 'hidden sm:block lg:hidden' : 'sm:block'}><Logo className="h-6" isDark /></div>
             
             {selectedStudent && role === 'admin' && (
               <div className="flex items-center gap-2 overflow-hidden">
                 <span className="hidden sm:inline text-xs font-medium text-slate-500">Gestão</span>
                 <svg className="hidden sm:inline h-3 w-3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={2} /></svg>
                 <span className="font-bold text-sm text-white truncate max-w-[120px] sm:max-w-none">{selectedStudent.name}</span>
               </div>
             )}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {role === 'admin' && selectedStudent && (
              <button onClick={handleExportPDF} disabled={isExporting} className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white transition-all disabled:opacity-50 shadow-lg shadow-indigo-900/20">
                {isExporting ? 'Gerando...' : (
                  <>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth={2}/></svg>
                    Consultoria PDF
                  </>
                )}
              </button>
            )}
            <div className="flex items-center gap-2">
              <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                 <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeWidth={2}/></svg>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-950 pb-20 sm:pb-8">
          {isLoading ? (
             <div className="flex flex-col items-center justify-center h-full gap-4">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">Sincronizando Banco...</p>
             </div>
          ) : role === 'student' ? (
            selectedStudent ? <StudentDashboard student={selectedStudent} /> : <div className="p-8 text-center text-slate-500">Nenhum aluno para simular.</div>
          ) : activeTab === 'portfolio' ? (
            <PortfolioView students={students} />
          ) : activeTab === 'settings' ? (
            <div className="max-w-4xl mx-auto p-4 sm:p-8">
              <SettingsSection credentials={adminCredentials} onUpdate={() => {}} />
            </div>
          ) : selectedStudent ? (
            <div ref={reportRef} className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Profile Card */}
              <div className="bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
                <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-8">
                  <div className="shrink-0">
                    <img src={selectedStudent.photoUrl} className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-slate-800 shadow-lg" alt={selectedStudent.name} />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-xl sm:text-2xl font-black text-white">{selectedStudent.name}</h2>
                    <p className="text-sm text-indigo-400 font-bold mb-4">{selectedStudent.goal}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                      <div className="px-3 py-1 bg-slate-800/80 rounded-xl border border-slate-700/50">
                        <span className="text-[10px] text-slate-500 font-bold uppercase block leading-tight">Idade</span>
                        <span className="text-xs font-bold text-slate-200">{selectedStudent.age} anos</span>
                      </div>
                    </div>
                  </div>
                  <div className="no-export flex sm:flex-col gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                    <button onClick={() => setIsAddingRecord(true)} className="flex-1 sm:w-full bg-white text-slate-900 px-4 py-3 rounded-xl font-bold text-xs active:scale-95 transition-all flex items-center justify-center gap-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4v16m8-8H4" strokeWidth={3}/></svg>
                      Adicionar Medidas
                    </button>
                    <button onClick={() => setIsConfirmingDelete(true)} className="px-4 py-3 bg-red-500/10 text-red-500 rounded-xl font-bold text-xs active:scale-95 transition-all">
                      Remover Aluno
                    </button>
                  </div>
                </div>
              </div>

              {/* General Notes Card */}
              <div className="bg-gradient-to-br from-indigo-900/20 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-500/10 shadow-xl relative group">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth={2}/></svg>
                    </div>
                    <div>
                      <h4 className="font-black text-white text-lg">Estratégia e Observações</h4>
                      <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Assessoria do Treinador</p>
                    </div>
                  </div>
                  <button onClick={() => isEditingGeneralNotes ? handleSaveGeneralNotes() : setIsEditingGeneralNotes(true)} className="no-export px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                    {isEditingGeneralNotes ? 'Salvar Plano' : 'Editar Observações'}
                  </button>
                </div>
                {isEditingGeneralNotes ? (
                  <textarea className="w-full h-32 bg-slate-950/50 border border-indigo-500/30 rounded-2xl p-4 text-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none animate-in fade-in" placeholder="Estratégia do aluno..." value={tempGeneralNotes} onChange={(e) => setTempGeneralNotes(e.target.value)} />
                ) : (
                  <div className="text-slate-300 text-sm leading-relaxed p-4 bg-slate-950/30 rounded-2xl border border-slate-800/50">
                    {selectedStudent.generalNotes || <span className="italic text-slate-600">Nenhuma observação estratégica registrada.</span>}
                  </div>
                )}
              </div>

              {/* Tabs Content */}
              <div className="no-export sticky top-0 z-30 py-2 -mx-4 px-4 bg-slate-950/50 backdrop-blur-md">
                <div className="flex gap-1 p-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-x-auto no-scrollbar">
                  <button onClick={() => setActiveTab('overview')} className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Visão Geral</button>
                  <button onClick={() => setActiveTab('focus')} className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'focus' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Plano Foco</button>
                  <button onClick={() => setActiveTab('measurements')} className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'measurements' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Tabela</button>
                  <button onClick={() => setActiveTab('notes')} className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'notes' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Diário</button>
                </div>
              </div>

              <div className="space-y-6 sm:space-y-8">
                {activeTab === 'overview' && (
                  <>
                    <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 relative group overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-emerald-600 rounded-xl text-white"><svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth={2}/></svg></div>
                          <h4 className="font-black text-white text-lg">Parecer Técnico da IA</h4>
                        </div>
                        <button onClick={runAiAnalysis} disabled={isAnalyzing} className="no-export w-full sm:w-auto bg-slate-800 text-emerald-400 px-4 py-2 rounded-xl font-bold text-xs uppercase border border-slate-700">
                          {isAnalyzing ? 'Consultando...' : 'Reavaliar com IA'}
                        </button>
                      </div>
                      {aiAnalysis ? <div className="text-slate-300 text-sm leading-relaxed italic p-4 bg-slate-950/50 rounded-2xl border border-emerald-500/10 animate-in fade-in duration-700">"{aiAnalysis}"</div> : <p className="text-xs text-slate-500 italic">O especialista virtual aguarda seus dados.</p>}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                      <EvolutionCharts data={selectedStudent.progressHistory} />
                      <MeasurementsCharts data={selectedStudent.progressHistory} />
                    </div>
                  </>
                )}
                {activeTab === 'focus' && <ImprovementPlan exercises={selectedStudent.assignedExercises || []} onAddClick={() => setIsAddingExercise(true)} onRemove={handleRemoveExercise} />}
                {activeTab === 'measurements' && (
                  <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead><tr className="bg-slate-950/30 text-[9px] font-black text-slate-500 uppercase tracking-widest"><th className="px-5 py-4">Data</th><th className="px-5 py-4 text-right">Peso</th><th className="px-5 py-4 text-right">BF%</th><th className="px-5 py-4 text-right">Músc</th></tr></thead>
                        <tbody className="divide-y divide-slate-800/50">{[...selectedStudent.progressHistory].reverse().map(record => (
                          <tr key={record.id} className="text-sm"><td className="px-5 py-4 font-bold text-slate-300">{new Date(record.date).toLocaleDateString('pt-BR')}</td><td className="px-5 py-4 text-right font-bold text-indigo-400">{record.weight}kg</td><td className="px-5 py-4 text-right font-bold text-rose-400">{record.bodyFat}%</td><td className="px-5 py-4 text-right font-bold text-emerald-400">{record.muscleMass}kg</td></tr>
                        ))}</tbody>
                      </table>
                    </div>
                  </div>
                )}
                {activeTab === 'notes' && <WorkoutNotesSection notes={selectedStudent.workoutNotes} onAddNote={handleAddWorkoutNote} onToggleImportant={handleToggleImportantNote} />}
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto p-4 sm:p-8 space-y-6 sm:space-y-10 animate-in fade-in duration-500">
              <div className="text-center sm:text-left">
                <h1 className="text-2xl sm:text-4xl font-black text-white mb-2">Painel do Treinador</h1>
                <p className="text-slate-500 text-sm font-medium">Gestão inteligente de performance e resultados.</p>
              </div>
              <DashboardStats totalStudents={students.length} activeStudents={students.filter(s => s.status === 'active').length} pendingReviews={students.filter(s => s.progressHistory.length < 2).length} />
              <div className="p-8 sm:p-12 bg-slate-900 rounded-3xl border border-slate-800 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 text-indigo-500"><svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeWidth={1.5}/></svg></div>
                <h3 className="text-xl font-bold text-white mb-2">Nenhum Aluno Selecionado</h3>
                <button onClick={() => setIsAddingStudent(true)} className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm">Cadastrar Novo Aluno</button>
              </div>
            </div>
          )}
        </div>
      </main>

      {isAddingRecord && <AddRecordModal onClose={() => setIsAddingRecord(false)} onSave={handleAddRecord} />}
      {isAddingExercise && <AddExerciseModal onClose={() => setIsAddingExercise(false)} onSave={handleAddExercise} />}
      {isAddingStudent && <AddStudentModal onClose={() => setIsAddingStudent(false)} onSave={handleAddStudent} />}
      {isConfirmingDelete && selectedStudent && <DeleteConfirmationModal studentName={selectedStudent.name} onClose={() => setIsConfirmingDelete(false)} onConfirm={handleDeleteStudent} />}
    </div>
  );
};

export default App;
