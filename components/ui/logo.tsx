import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="w-10 h-10 bg-terra rounded-lg flex items-center justify-center shadow-sm">
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 18V16C4 16 6 15 12 15C18 15 20 16 20 16V18M4 14V12C4 12 6 11 12 11C18 11 20 12 20 12V14M4 10V8C4 8 6 7 12 7C18 7 20 8 20 8V10M12 4C12 4 6 5 4 6V20C4 20 6 21 12 21C18 21 20 20 20 20V6C18 5 12 4 12 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span className="font-display text-2xl tracking-[0.02em] text-text-primary">ESPORTORIUM</span>
  </div>
);
