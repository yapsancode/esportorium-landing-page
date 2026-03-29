import React from 'react';
import { Button } from "./button";

export const TournamentCard = ({ badge, name, format, teams, prize, slots, status }: any) => (
  <div 
    className="bg-white border border-border rounded-lg p-6 border-t-[3px] border-t-terra transition-all duration-200 hover:border-[#b5502a33]"
  >
    <div className="flex justify-between items-start mb-4">
      <span className="bg-terra-subtle text-terra-light font-sans font-medium text-[0.7rem] uppercase px-3 py-1 rounded-full">
        {badge}
      </span>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-terra animate-pulse" />
        <span className="font-sans text-[0.75rem] text-text-secondary uppercase tracking-wider">{status}</span>
      </div>
    </div>
    <h3 className="font-display text-[1.4rem] mb-4 text-text-primary">{name}</h3>
    <div className="space-y-2 mb-6">
      <div className="flex justify-between text-[0.875rem]">
        <span className="text-text-secondary">Format</span>
        <span className="text-text-primary font-medium">{format}</span>
      </div>
      <div className="flex justify-between text-[0.875rem]">
        <span className="text-text-secondary">Teams</span>
        <span className="text-text-primary font-medium">{teams}</span>
      </div>
      <div className="flex justify-between text-[0.875rem]">
        <span className="text-text-secondary">Prize</span>
        <span className="text-text-primary font-medium">{prize}</span>
      </div>
      <div className="flex justify-between text-[0.875rem]">
        <span className="text-text-secondary">Slots</span>
        <span className="text-text-primary font-medium">{slots}</span>
      </div>
    </div>
    <Button variant="ghost" className="w-full text-[0.85rem] py-2">View Details</Button>
  </div>
);

