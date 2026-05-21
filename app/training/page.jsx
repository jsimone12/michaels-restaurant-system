'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { modules, lessons, focusByRole } from '@/lib/data';

export default function TrainingPage() {
  const router = useRouter();
  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState('');
  const [activeLesson, setActiveLesson] = useState(null);
  const [completed, setCompleted] = useState({});
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [view, setView] = useState('dashboard'); // dashboard | lesson

  useEffect(() => {
    const name = sessionStorage.getItem('staffName');
    const role = sessionStorage.getItem('staffRole');
    if (!name || !role) { router.push('/'); return; }
    setStaffName(name);
    setStaffRole(role);
    const saved = sessionStorage.getItem('completed_' + name);
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  function openLesson(key) {
    setActiveLesson(key);
    setQuizAnswered(false);
    setQuizResult(null);
    setView('lesson');
  }

  function answerQuiz(idx) {
    if (quizAnswered) return;
    const lesson = lessons[activeLesson];
    setQuizAnswered(true);
    setQuizResult(idx === lesson.quiz.correct ? 'pass' : 'fail');
  }

  function markComplete() {
    const updated = { ...completed, [activeLesson]: true };
    setCompleted(updated);
    sessionStorage.setItem('completed_' + staffName, JSON.stringify(updated));
    setView('dashboard');
  }

  const focus = focusByRole[staffRole] || {};
  const roleModules = modules[staffRole] || [];
  const firstName = staffName.split(' ')[0];

  if (view === 'lesson' && activeLesson) {
    const lesson = lessons[activeLesson];
    const idx = roleModules.findIndex(m => m.key === activeLesson);
    const progress = ((idx + 1) / roleModules.length) * 100;

    return (
      <div className="min-h-screen bg-[#0D0D0D] text-[#F5EFE0] font-light">
        <div className="max-w-lg mx-auto px-6 py-8">

          <button
            onClick={() => setView('dashboard')}
            className="text-[#8A8070] text-xs tracking-widest uppercase mb-6 block hover:text-[#F5EFE0] transition-colors"
          >
            ← Back to modules
          </button>

          <div className="h-0.5 bg-[rgba(201,168,76,0.15)] rounded mb-6">
            <div
              className="h-0.5 bg-[#C9A84C] rounded transition-all duration-500"
              style={{ width: progress + '%' }}
            />
          </div>

          <div className="inline-block text-xs tracking-[0.2em] uppercase text-[#C9A84C] bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] rounded-full px-3 py-1 mb-4">
            {staffRole}
          </div>

          <h1 className="font-serif text-2xl font-light text-white mb-2 leading-snug">{lesson.title}</h1>

          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-xs tracking-[0.15em] uppercase text-[#8A8070]">Generated from tonight's guest feedback</span>
          </div>

          {lesson.content.map((section, i) => (
            <div key={i} className="mb-6">
              <div className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] mb-3">{section.heading}</div>
              {section.body && <p className="text-sm text-[#8A8070] leading-relaxed">{section.body}</p>}
              {section.points && (
                <div className="flex flex-col gap-3">
                  {section.points.map((point, j) => (
                    <div key={j} className="flex gap-3 text-sm text-[#F5EFE0] leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0 mt-2" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="bg-[#1C1A16] border border-[rgba(201,168,76,0.2)] rounded-lg p-5 mt-6">
            <div className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-3">Knowledge check</div>
            <p className="text-sm text-white font-normal mb-4 leading-relaxed">{lesson.quiz.q}</p>
            <div className="flex flex-col gap-2 mb-3">
              {lesson.quiz.options.map((opt, i) => {
                let cls = 'bg-[rgba(255,255,255,0.03)] border border-[rgba(201,168,76,0.15)] text-[#F5EFE0]';
                if (quizAnswered) {
                  if (i === lesson.quiz.correct) cls = 'bg-[rgba(107,175,138,0.1)] border border-[#6BAF8A] text-[#6BAF8A]';
                  else if (quizResult === 'fail' && i === lesson.quiz.options.indexOf(lesson.quiz.options[i]) && lesson.quiz.options[i] !== lesson.quiz.options[lesson.quiz.correct]) cls = 'bg-[rgba(255,255,255,0.03)] border border-[rgba(201,168,76,0.1)] text-[#555]';
                }
                return (
                  <button
                    key={i}
                    onClick={() => answerQuiz(i)}
                    disabled={quizAnswered}
                    className={`${cls} rounded-md px-4 py-3 text-sm text-left transition-all hover:border-[#C9A84C] disabled:cursor-default`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizAnswered && (
              <div className={`text-xs leading-relaxed p-3 rounded-md ${quizResult === 'pass' ? 'bg-[rgba(107,175,138,0.1)] text-[#6BAF8A] border border-[rgba(107,175,138,0.3)]' : 'bg-[rgba(224,112,112,0.08)] text-[#E07070] border border-[rgba(224,112,112,0.2)]'}`}>
                {quizResult === 'pass' ? lesson.quiz.feedback : lesson.quiz.wrong_feedback}
              </div>
            )}
          </div>

          {quizAnswered && (
            <button
              onClick={markComplete}
              className="w-full mt-4 bg-[#C9A84C] text-[#0D0D0D] font-medium text-xs tracking-[0.25em] uppercase py-4 rounded-md hover:bg-[#E8C97A] transition-colors"
            >
              Mark complete and continue
            </button>
          )}

          <button
            onClick={() => setView('dashboard')}
            className="w-full mt-3 bg-transparent border border-[rgba(138,128,112,0.25)] text-[#8A8070] text-xs tracking-[0.2em] uppercase py-3 rounded-md hover:border-[#8A8070] hover:text-[#F5EFE0] transition-all"
          >
            Return to modules
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5EFE0] font-light">
      <div className="max-w-lg mx-auto px-6 py-8">

        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-xl font-light text-white">Good evening, {firstName}</h1>
          <span className="text-xs tracking-[0.2em] uppercase text-[#C9A84C] bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] rounded-full px-3 py-1">
            {staffRole}
          </span>
        </div>

        <div className="bg-[#1C1A16] border border-[#C9A84C] rounded-lg p-5 mb-6">
          <div className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-2">Focus for tonight</div>
          <h2 className="font-serif text-lg text-white mb-2">{focus.title}</h2>
          <p className="text-xs text-[#8A8070] leading-relaxed">{focus.desc}</p>
        </div>

        <div className="text-xs tracking-[0.25em] uppercase text-[#8A8070] mb-3">Your training modules</div>

        <div className="flex flex-col gap-3 mb-6">
          {roleModules.map((mod, i) => {
            const done = completed[mod.key];
            return (
              <button
                key={mod.key}
                onClick={() => openLesson(mod.key)}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all hover:border-[#C9A84C] ${done ? 'bg-[#1C1A16] border-[rgba(107,175,138,0.4)]' : 'bg-[#1C1A16] border-[rgba(201,168,76,0.2)]'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs flex-shrink-0 ${done ? 'bg-[#6BAF8A] border-[#6BAF8A] text-white' : 'border-[rgba(201,168,76,0.2)] text-[#8A8070]'}`}>
                    {done ? '✓' : i + 1}
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-white font-normal">{mod.title}</div>
                    <div className="text-xs text-[#8A8070] mt-0.5">{mod.meta}</div>
                  </div>
                </div>
                <span className="text-[#8A8070]">→</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => { sessionStorage.clear(); router.push('/'); }}
          className="w-full bg-transparent border border-[rgba(138,128,112,0.25)] text-[#8A8070] text-xs tracking-[0.2em] uppercase py-3 rounded-md hover:border-[#8A8070] hover:text-[#F5EFE0] transition-all"
        >
          Sign out
        </button>

      </div>
    </div>
  );
}
