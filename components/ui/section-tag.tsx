import React from 'react';

export const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <span className="block font-sans font-medium text-[0.75rem] tracking-[0.12em] uppercase text-terra mb-3">
    {children}
  </span>
);
