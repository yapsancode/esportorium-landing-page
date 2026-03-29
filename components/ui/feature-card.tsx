import React from 'react';

export const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div 
    className="bg-white border border-border rounded-lg p-8 transition-all duration-200 hover:shadow-[0_4px_16px_rgba(26,20,16,0.10)] hover:-translate-y-[2px]"
  >
    <div className="w-11 h-11 bg-terra-subtle rounded-lg flex items-center justify-center mb-5 text-terra">
      <Icon size={22} />
    </div>
    <h3 className="font-display text-[1.5rem] mb-3 text-text-primary">{title}</h3>
    <p className="font-sans text-text-secondary leading-relaxed text-[0.95rem]">{description}</p>
  </div>
);

