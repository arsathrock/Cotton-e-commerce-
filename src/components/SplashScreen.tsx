import {useCallback, useEffect, useState} from 'react';
import {COMPANY_INFO} from '../data/catalog';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({onComplete}: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  const triggerExit = useCallback(() => {
    setExiting((prev) => (prev ? prev : true));
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => {
      triggerExit();
    }, 1250);

    const handleKeyDown = () => triggerExit();
    window.addEventListener('keydown', handleKeyDown, {once: true});

    return () => {
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, triggerExit]);

  useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 420);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${COMPANY_INFO.name}`}
      onClick={triggerExit}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 select-none cursor-pointer ${
        exiting ? 'ag-splash-exit pointer-events-none' : ''
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        {/* Minimal geometric textile emblem */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[12px] border border-[#e5e5e5] bg-[#f5f5f7] flex items-center justify-center mb-5 ag-scale-in">
          <svg
            viewBox="0 0 48 48"
            className="w-8 h-8 sm:w-9 sm:h-9 text-[#15803d]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 36L24 10L36 36"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ag-splash-stroke"
            />
            <path
              d="M16.5 27H31.5"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="ag-splash-stroke"
              style={{animationDelay: '0.28s'}}
            />
            <path
              d="M11 16C17 12.5 31 12.5 37 16"
              stroke="#111111"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="ag-splash-stroke"
              style={{animationDelay: '0.4s'}}
            />
          </svg>
        </div>

        {/* Brand wordmark */}
        <h1
          className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#111111] ag-splash-rise"
          style={{animationDelay: '0.18s'}}
        >
          {COMPANY_INFO.name}
        </h1>

        <p
          className="mt-2 text-xs sm:text-sm font-medium text-[#525252] ag-splash-rise"
          style={{animationDelay: '0.32s'}}
        >
          {COMPANY_INFO.motto}
        </p>

        {/* Hairline progress bar */}
        <div className="mt-7 w-40 sm:w-48 h-[2px] rounded-full bg-[#e5e5e5] overflow-hidden">
          <div className="w-full h-full bg-[#15803d] ag-splash-bar" />
        </div>

        <p
          className="mt-3 text-[11px] text-[#525252] ag-splash-rise"
          style={{animationDelay: '0.45s'}}
        >
          Royapuram, Chennai
        </p>
      </div>
    </div>
  );
}
