'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { STAFF_PIN, OWNER_PIN } from '@/lib/data';

export default function Home() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [ownerMode, setOwnerMode] = useState(false);

  function pressKey(val) {
    if (pin.length >= 4) return;
    const newPin = pin + val;
    setPin(newPin);
    setError('');
    if (newPin.length === 4) setTimeout(() => checkPin(newPin), 200);
  }

  function deleteLast() {
    setPin(pin.slice(0, -1));
    setError('');
  }

  function checkPin(value) {
    if (!ownerMode && value === STAFF_PIN) {
      router.push('/roster');
    } else if (ownerMode && value === OWNER_PIN) {
      router.push('/owner');
    } else {
      setError('Incorrect PIN. Please try again.');
      setPin('');
    }
  }

  function switchToOwner() {
    setPin('');
    setError('');
    setOwnerMode(true);
  }

  function switchToStaff() {
    setPin('');
    setError('');
    setOwnerMode(false);
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5EFE0] font-light flex items-center justify-center">
      <div className="flex flex-col items-center px-6 py-12 w-full max-w-sm">

        {/* Logo */}
        <div className="w-14 h-14 rounded-full border border-[#C9A84C] flex items-center justify-center font-serif text-2xl text-[#C9A84C] mb-5">
          M
        </div>
        <h1 className="font-serif text-3xl font-light tracking-[0.15em] uppercase text-white mb-1">
          Michael's
        </h1>
        <p className="text-xs tracking-[0.25em] uppercase text-[#C9A84C] mb-10">
          {ownerMode ? 'Owner Dashboard' : 'Staff Training System'}
        </p>

        {/* PIN label */}
        <p className="text-xs tracking-[0.2em] uppercase text-[#8A8070] mb-4">
          Enter your PIN
        </p>

        {/* PIN dots */}
        <div className="flex gap-4 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full border transition-all duration-150 ${i < pin.length ? 'bg-[#C9A84C] border-[#C9A84C]' : 'border-[rgba(201,168,76,0.3)] bg-transparent'}`}
            />
          ))}
        </div>

        {/* PIN pad */}
        <div className="grid grid-cols-3 gap-3 w-56 mb-4">
          {['1','2','3','4','5','6','7','8','9','','0','del'].map((key) => (
            <button
              key={key}
              onClick={() => key === 'del' ? deleteLast() : key !== '' ? pressKey(key) : null}
              className={`aspect-square rounded-lg border border-[rgba(201,168,76,0.2)] font-light text-lg text-white transition-all hover:bg-[rgba(201,168,76,0.1)] hover:border-[#C9A84C] ${key === '' ? 'invisible' : ''} ${key === 'del' ? 'text-sm text-[#8A8070]' : ''} bg-[rgba(255,255,255,0.04)]`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* Error */}
        <div className="h-4 mb-4">
          {error && <p className="text-xs text-[#E07070] tracking-wide">{error}</p>}
        </div>

        {/* Toggle link */}
        <div className="flex gap-5">
          {ownerMode ? (
            <button
              onClick={switchToStaff}
              className="text-xs tracking-[0.15em] uppercase text-[#8A8070] underline hover:text-[#C9A84C] transition-colors"
            >
              Staff login
            </button>
          ) : (
            <button
              onClick={switchToOwner}
              className="text-xs tracking-[0.15em] uppercase text-[#8A8070] underline hover:text-[#C9A84C] transition-colors"
            >
              Owner dashboard
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
