import React from 'react';

export const Step = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="group relative py-8 border-b border-border last:border-0">
    <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
      <span className="font-display text-5xl md:text-6xl text-terra-border group-hover:text-terra transition-colors duration-300">
        {number}
      </span>
      <div className="flex-1">
        <h3 className="font-display text-2xl md:text-3xl mb-3 text-text-primary">{title}</h3>
        <p className="font-sans text-text-secondary text-[1.05rem] leading-relaxed max-w-xl">
          {description}
        </p>
      </div>
    </div>
  </div>
);
