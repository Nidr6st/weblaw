import React from 'react';

const ScalesOfJustice = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    <path d="M4 12v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    <path d="M22 12 12 4 2 12" />
  </svg>
);

const ParagraphSymbol = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 22V2M14 22V2" />
    <path d="M14 2h-4c-2.76 0-5 2.24-5 5s2.24 5 5 5h4" />
    <path d="M14 12h-4c-2.76 0-5 2.24-5 5s2.24 5 5 5h4" />
  </svg>
);

const Gavel = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="m14 13-6.5 6.5a2 2 0 0 1-2.828 0l-.828-.828a2 2 0 0 1 0-2.828L10.5 9.5" />
    <path d="M21 11.5 12.5 3" />
    <path d="m15.5 17 5.5-5.5a2 2 0 0 0 0-2.828l-2.172-2.172a2 2 0 0 0-2.828 0L10.5 12" />
    <path d="m11.5 8 5.5 5.5" />
  </svg>
);

const Pillars = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M4 19v-2M20 19v-2" />
    <path d="M5 17h14" />
    <path d="M7 17V7M12 17V7M17 17V7" />
    <path d="M5 7h14" />
    <path d="M4 5v-2M20 5v-2" />
    <path d="M3 3h18" />
  </svg>
);

const OpenBook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

export function LawSymbolsBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none" style={{ color: 'rgba(100, 160, 255, 0.12)' }}>
      <ScalesOfJustice className="absolute top-[10%] left-[5%] w-32 h-32 opacity-40 rotate-12" />
      <ParagraphSymbol className="absolute top-[25%] right-[10%] w-40 h-40 opacity-50 -rotate-6" />
      <Gavel className="absolute top-[45%] left-[15%] w-24 h-24 opacity-60 rotate-45" />
      <Pillars className="absolute top-[60%] right-[20%] w-48 h-48 opacity-40" />
      <OpenBook className="absolute top-[80%] left-[8%] w-36 h-36 opacity-50 -rotate-12" />
      
      <ScalesOfJustice className="absolute top-[85%] right-[5%] w-20 h-20 opacity-60 -rotate-12" />
      <ParagraphSymbol className="absolute top-[5%] right-[40%] w-24 h-24 opacity-40 rotate-12" />
      <Gavel className="absolute top-[35%] left-[45%] w-32 h-32 opacity-50 -rotate-45" />
      <Pillars className="absolute top-[75%] left-[45%] w-28 h-28 opacity-40" />
      <OpenBook className="absolute top-[15%] left-[30%] w-40 h-40 opacity-60 rotate-6" />

      <ScalesOfJustice className="absolute top-[55%] right-[35%] w-36 h-36 opacity-40 rotate-6" />
      <ParagraphSymbol className="absolute top-[90%] left-[35%] w-28 h-28 opacity-50 -rotate-12" />
      <Gavel className="absolute top-[20%] right-[25%] w-24 h-24 opacity-60 rotate-12" />
      <Pillars className="absolute top-[40%] left-[5%] w-20 h-20 opacity-40" />
      <OpenBook className="absolute top-[70%] right-[10%] w-32 h-32 opacity-50 -rotate-6" />
    </div>
  );
}
