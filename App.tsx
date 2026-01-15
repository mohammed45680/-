
import React, { useState, useEffect } from 'react';
import { UserRole, Exercise } from './types';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';

const INITIAL_EXERCISES: Exercise[] = [
  {
    id: '1',
    studentName: 'أحمد',
    topic: 'الرياضيات',
    difficulty: 'متوسط',
    question: 'ما هي قيمة x في المعادلة 2x + 5 = 15؟',
    answer: 'x = 5',
    timestamp: Date.now(),
    approved: true,
    studentCode: 'FLUT-992'
  }
];

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>(INITIAL_EXERCISES);
  const [studentCode] = useState(() => 'FLUT-' + Math.floor(100 + Math.random() * 900));

  const addExercise = (ex: Exercise) => {
    setExercises(prev => [ex, ...prev]);
  };

  const approveExercise = (id: string) => {
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, approved: true } : ex));
  };

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-600 to-purple-700">
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600 text-3xl shadow-inner">
            <i className="fas fa-school"></i>
          </div>
          <h1 className="text-3xl font-black text-slate-800 mb-2">SmartExam AI</h1>
          <p className="text-slate-500 mb-8 font-medium">مرحباً بك في منصة الامتحانات الذكية المدعومة بالذكاء الاصطناعي</p>
          
          <div className="space-y-4">
            <button 
              onClick={() => setRole(UserRole.STUDENT)}
              className="w-full flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
            >
              <div className="text-right">
                <span className="block font-bold text-slate-800 group-hover:text-indigo-700">دخول كطالب</span>
                <span className="text-xs text-slate-400">توليد تمارين وتقديمها للأستاذ</span>
              </div>
              <i className="fas fa-user-graduate text-slate-300 group-hover:text-indigo-500 text-xl"></i>
            </button>

            <button 
              onClick={() => setRole(UserRole.TEACHER)}
              className="w-full flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-slate-800 hover:bg-slate-50 transition-all group"
            >
              <div className="text-right">
                <span className="block font-bold text-slate-800 group-hover:text-slate-900">دخول كأستاذ</span>
                <span className="text-xs text-slate-400">إدارة التمارين وبناء الامتحانات</span>
              </div>
              <i className="fas fa-chalkboard-teacher text-slate-300 group-hover:text-slate-800 text-xl"></i>
            </button>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-100 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            Powered by Gemini 3 Flash & Flutter Integration
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setRole(null)}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm">
                <i className="fas fa-bolt"></i>
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">SmartExam</span>
            </div>
            <button 
              onClick={() => setRole(null)}
              className="text-slate-500 hover:text-red-500 font-bold transition-colors flex items-center gap-2"
            >
              تسجيل الخروج
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </nav>

      <main>
        {role === UserRole.STUDENT ? (
          <StudentDashboard onAddExercise={addExercise} studentCode={studentCode} />
        ) : (
          <TeacherDashboard exercises={exercises} onApprove={approveExercise} />
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-white border-t border-slate-200 p-4 text-center text-xs text-slate-400">
        © 2024 نظام إدارة الامتحانات الذكي - كل طالب يملك كود تطبيق Flutter خاص
      </footer>
    </div>
  );
};

export default App;
