'use client';
import { useRouter } from 'next/navigation';
import { roster } from '@/lib/data';

export default function RosterPage() {
  const router = useRouter();

  function selectStaff(name, role) {
    sessionStorage.setItem('staffName', name);
    sessionStorage.setItem('staffRole', role);
    router.push('/training');
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5EFE0] font-light">
      <div className="max-w-lg mx-auto px-6 py-10">

        <button
          onClick={() => router.push('/')}
          className="text-[#8A8070] text-xs tracking-widest uppercase mb-8 block hover:text-[#F5EFE0] transition-colors"
        >
          ← Back
        </button>

        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl font-light text-white mb-2">Good evening.</h1>
          <p className="text-xs tracking-[0.25em] uppercase text-[#C9A84C]">Select your name to begin</p>
        </div>

        <div className="flex flex-col gap-3">
          {roster.map((staff) => (
            <button
              key={staff.name}
              onClick={() => selectStaff(staff.name, staff.role)}
              className="bg-[#1C1A16] border border-[rgba(201,168,76,0.2)] rounded-lg px-5 py-4 flex items-center justify-between hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.06)] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center font-serif text-base text-[#C9A84C] flex-shrink-0">
                  {staff.initials}
                </div>
                <div className="text-left">
                  <div className="text-sm font-normal text-white mb-1">{staff.name}</div>
                  <div className="text-xs tracking-[0.15em] uppercase text-[#8A8070]">{staff.role}</div>
                </div>
              </div>
              <span className="text-[#8A8070] text-lg">→</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
