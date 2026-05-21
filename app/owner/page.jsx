'use client';
import { useRouter } from 'next/navigation';
import { mockScores, ownerInsight, roster, trainingStatus } from '@/lib/data';

export default function OwnerPage() {
  const router = useRouter();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  function getScoreColor(val) {
    if (val >= 4.0) return '#6BAF8A';
    if (val >= 3.5) return '#E8A84C';
    return '#E07070';
  }

  function getMetricClass(val) {
    if (val >= 4.0) return 'text-[#6BAF8A]';
    if (val >= 3.5) return 'text-[#E8A84C]';
    return 'text-[#E07070]';
  }

  const avgService = mockScores.find(s => s.label === 'Quality of service')?.val;
  const avgFood = mockScores.find(s => s.label === 'Food quality')?.val;
  const avgAttentiveness = mockScores.find(s => s.label === 'Staff attentiveness')?.val;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5EFE0] font-light">
      <div className="max-w-lg mx-auto px-6 py-8">

        <div className="mb-6">
          <h1 className="font-serif text-2xl font-light text-white mb-1">Owner Dashboard</h1>
          <p className="text-xs tracking-[0.15em] uppercase text-[#8A8070]">{today}</p>
        </div>

        <div className="flex items-center gap-2 mb-5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
          <span className="text-xs tracking-[0.15em] uppercase text-[#8A8070]">Refreshed daily from guest feedback</span>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-[#1C1A16] border border-[rgba(201,168,76,0.2)] rounded-lg p-3 text-center">
            <div className={`font-serif text-3xl leading-none mb-1 ${getMetricClass(avgService)}`}>{avgService?.toFixed(1)}</div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-[#8A8070]">Avg service</div>
          </div>
          <div className="bg-[#1C1A16] border border-[rgba(201,168,76,0.2)] rounded-lg p-3 text-center">
            <div className={`font-serif text-3xl leading-none mb-1 ${getMetricClass(avgFood)}`}>{avgFood?.toFixed(1)}</div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-[#8A8070]">Avg food</div>
          </div>
          <div className="bg-[#1C1A16] border border-[rgba(201,168,76,0.2)] rounded-lg p-3 text-center">
            <div className={`font-serif text-3xl leading-none mb-1 ${getMetricClass(avgAttentiveness)}`}>{avgAttentiveness?.toFixed(1)}</div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-[#8A8070]">Attentiveness</div>
          </div>
        </div>

        {/* Insight Card */}
        <div className="bg-[#1C1A16] border border-[#C9A84C] rounded-lg p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-xs tracking-[0.25em] uppercase text-[#C9A84C]">Insight for tonight</span>
          </div>
          <p className="text-sm text-[#F5EFE0] leading-relaxed">{ownerInsight}</p>
        </div>

        {/* Score Breakdown */}
        <div className="mb-5">
          <div className="text-xs tracking-[0.25em] uppercase text-[#8A8070] mb-3">Category breakdown — last 12 responses</div>
          <div className="flex flex-col gap-3">
            {mockScores.map((score) => (
              <div key={score.label} className="flex items-center gap-3">
                <div className="text-xs text-[#8A8070] w-32 flex-shrink-0">{score.label}</div>
                <div className="flex-1 h-1.5 bg-[rgba(255,255,255,0.07)] rounded-full">
                  <div
                    className="h-1.5 rounded-full transition-all duration-700"
                    style={{ width: `${(score.val / 5) * 100}%`, background: getScoreColor(score.val) }}
                  />
                </div>
                <div className="text-xs text-white w-6 text-right flex-shrink-0">{score.val.toFixed(1)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Activity */}
        <div className="mb-6">
          <div className="text-xs tracking-[0.25em] uppercase text-[#8A8070] mb-3">Training activity today</div>
          <div className="flex flex-col">
            {roster.map((staff) => {
              const status = trainingStatus[staff.name];
              return (
                <div key={staff.name} className="flex items-center justify-between py-3 border-b border-[rgba(201,168,76,0.08)]">
                  <div>
                    <div className="text-sm text-[#F5EFE0]">{staff.name}</div>
                    <div className="text-xs text-[#8A8070] mt-0.5">{staff.role}</div>
                  </div>
                  <span className={`text-[10px] tracking-[0.1em] px-3 py-1 rounded-full border ${status === 'done' ? 'bg-[rgba(107,175,138,0.1)] text-[#6BAF8A] border-[rgba(107,175,138,0.3)]' : 'bg-[rgba(138,128,112,0.1)] text-[#8A8070] border-[rgba(138,128,112,0.2)]'}`}>
                    {status === 'done' ? 'Completed' : 'Pending'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => router.push('/')}
          className="text-[#8A8070] text-xs tracking-[0.15em] uppercase hover:text-[#F5EFE0] transition-colors"
        >
          Sign out
        </button>

      </div>
    </div>
  );
}
