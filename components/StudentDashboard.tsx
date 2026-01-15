
import React, { useState } from 'react';
import { generateAIExercise } from '../services/geminiService';
import { Exercise } from '../types';

interface Props {
  onAddExercise: (ex: Exercise) => void;
  studentCode: string;
}

export const StudentDashboard: React.FC<Props> = ({ onAddExercise, studentCode }) => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('متوسط');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState<{ question: string; answer: string } | null>(null);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const result = await generateAIExercise(topic, difficulty);
      setGenerated(result);
    } catch (error) {
      console.error(error);
      alert('فشل توليد التمرين. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!generated) return;
    const newEx: Exercise = {
      id: Math.random().toString(36).substr(2, 9),
      studentName: 'طالب (افتراضي)',
      topic,
      difficulty: difficulty as any,
      question: generated.question,
      answer: generated.answer,
      timestamp: Date.now(),
      approved: false,
      studentCode
    };
    onAddExercise(newEx);
    setGenerated(null);
    setTopic('');
    alert('تم إرسال التمرين للأستاذ بنجاح!');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-indigo-700">بوابة الطالب</h1>
          <p className="text-slate-500">كود الطالب: <span className="font-mono font-bold text-indigo-600">{studentCode}</span></p>
        </div>
        <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold">
          <i className="fas fa-user-graduate ml-2"></i> طالب
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <i className="fas fa-magic text-purple-500 ml-2"></i> توليد تمرين جديد بالذكاء الاصطناعي
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">الموضوع</label>
              <input 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="مثال: المعادلات التربيعية، الثورة الفرنسية..."
                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">المستوى</label>
              <select 
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="سهل">سهل</option>
                <option value="متوسط">متوسط</option>
                <option value="صعب">صعب</option>
              </select>
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading || !topic}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <i className="fas fa-spinner fa-spin ml-2"></i>
              ) : (
                <i className="fas fa-brain ml-2"></i>
              )}
              {loading ? 'جاري التوليد...' : 'توليد تمرين'}
            </button>
          </div>
        </section>

        <section className="bg-slate-100 p-6 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
          {!generated ? (
            <div className="text-slate-400">
              <i className="fas fa-lightbulb text-5xl mb-4"></i>
              <p>سيظهر التمرين المولد هنا للمراجعة قبل الإرسال</p>
            </div>
          ) : (
            <div className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-white p-4 rounded-xl text-right shadow-sm border border-indigo-100">
                <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">السؤال</span>
                <p className="mt-2 text-slate-800 leading-relaxed">{generated.question}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-right shadow-sm border border-green-100">
                <span className="text-xs font-bold text-green-600 uppercase tracking-wider">الإجابة النموذجية</span>
                <p className="mt-2 text-slate-800 leading-relaxed">{generated.answer}</p>
              </div>
              <button 
                onClick={handleSubmit}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center"
              >
                <i className="fas fa-paper-plane ml-2"></i> إرسال للأستاذ
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
