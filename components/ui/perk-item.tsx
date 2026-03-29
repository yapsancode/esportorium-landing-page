import React from 'react';

export const PerkItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 text-[0.875rem] text-text-primary">
    <div className="w-1.5 h-1.5 rounded-full bg-terra flex-shrink-0" />
    <span>{children}</span>
  </div>
);
