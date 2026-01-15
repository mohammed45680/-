
import React, { useState } from 'react';
import { Exercise, Exam } from '../types';

interface Props {
  exercises: Exercise[];
  onApprove: (id: string) => void;
}

export const TeacherDashboard: React.FC<Props> = ({ exercises, onApprove }) => {
  const [selectedEx, setSelectedEx] = useState<string[]>([]);
  const [examGenerated, setExamGenerated] = useState<Exam | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedEx(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleCreateExam = () => {
    if (selectedEx.length === 0) return;
    const examEx = exercises.filter(e => selectedEx.includes(e.id));
    const newExam: Exam = {
      id: 'EXAM-' + Date.now(),
      teacherId: 'teacher-1',
      title: 'امتحان الفترة الأولى',
      exercises: examEx,
      studentCodes: Array.from(new Set(exercises.map(e => e.studentCode)))
    };
    setExamGenerated(newExam);
  };

  const pendingCount = exercises.filter(e => !e.approved).length;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <header className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">لوحة تحكم الأستاذ</h1>
          <p className="text-slate-500">إدارة التمارين وتجهيز الامتحانات</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-bold">
            {pendingCount} تمارين بانتظار الموافقة
          </div>
          <div className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-bold">
            <i className="fas fa-chalkboard-teacher ml-2"></i> أستاذ
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-slate-700 flex items-center">
            <i className="fas fa-list-check ml-2 text-indigo-500"></i> قائمة التمارين المقترحة
          </h2>
          
          <div className="space-y-4">
            {exercises.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-200">
                <i className="fas fa-inbox text-slate-300 text-5xl mb-4"></i>
                <p className="text-slate-400">لا توجد تمارين مرسلة حالياً</p>
              </div>
            ) : (
              exercises.map(ex => (
                <div key={ex.id} className={`bg-white p-5 rounded-xl shadow-sm border-2 transition-all ${ex.approved ? 'border-green-200' : 'border-slate-100'}`}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-1">الموضوع: {ex.topic}</span>
                      <h3 className="font-bold text-slate-800">{ex.question}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      {!ex.approved ? (
                        <button 
                          onClick={() => onApprove(ex.id)}
                          className="text-green-600 bg-green-50 px-3 py-1 rounded-lg text-sm font-bold hover:bg-green-100"
                        >
                          موافقة
                        </button>
                      ) : (
                        <input 
                          type="checkbox" 
                          checked={selectedEx.includes(ex.id)} 
                          onChange={() => toggleSelect(ex.id)}
                          className="w-5 h-5 accent-indigo-600 cursor-pointer"
                        />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mt-4 border-t pt-3">
                    <span>بواسطة: <span className="font-bold">{ex.studentCode}</span></span>
                    <span className={`px-2 py-1 rounded-md font-bold ${ex.difficulty === 'صعب' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                      {ex.difficulty}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-6">
            <h2 className="text-xl font-bold mb-4">صانع الامتحانات</h2>
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl">
                <p className="text-sm text-slate-600">التمارين المختارة</p>
                <p className="text-3xl font-black text-indigo-600">{selectedEx.length}</p>
              </div>
              <button 
                onClick={handleCreateExam}
                disabled={selectedEx.length === 0}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center disabled:opacity-50"
              >
                <i className="fas fa-file-export ml-2"></i> إنشاء امتحان مخصص
              </button>
            </div>

            {examGenerated && (
              <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-xl animate-bounce-short">
                <h3 className="text-green-800 font-bold mb-2">تم إنشاء الامتحان!</h3>
                <p className="text-sm text-green-700">تم توليد {examGenerated.studentCodes.length} نسخة لكل طالب بكود فريد.</p>
                <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-green-700">
                  <i className="fas fa-download ml-2"></i> تحميل ملفات Flutter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
