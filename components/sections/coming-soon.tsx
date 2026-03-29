import React from 'react';
import { SectionTag } from "../ui/section-tag";
import { TournamentCard } from "../ui/tournament-card";
import { FadeIn } from "../animations/fade-in";
import { TextReveal } from "../animations/text-reveal";

export const ComingSoon = () => (
  <section className="py-24 md:py-32 bg-background">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="mb-16">
        <SectionTag>Coming Soon</SectionTag>
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] mb-4 text-balance">
          <TextReveal split="words">First Tournaments.</TextReveal>
        </h2>
        <FadeIn delay={0.2} yOffset={20}>
          <p className="font-sans text-text-secondary text-lg max-w-xl">
            These are placeholder tournaments — real ones go live at launch. Be first in line.
          </p>
        </FadeIn>
      </div>

      <FadeIn stagger={0.15} yOffset={40} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TournamentCard 
          badge="Selangor"
          name="Klang Valley Open Cup"
          format="Single Elim · BO3"
          teams="16 max"
          prize="RM 500"
          slots="0 / 16"
          status="Registration Soon"
        />
        <TournamentCard 
          badge="Kuala Lumpur"
          name="KL Legends Invitational"
          format="Single Elim · BO5"
          teams="8 max"
          prize="RM 1,000"
          slots="0 / 8"
          status="Registration Soon"
        />
        <TournamentCard 
          badge="Johor"
          name="Southern Clash Series"
          format="Single Elim · BO3"
          teams="32 max"
          prize="RM 300"
          slots="0 / 32"
          status="Registration Soon"
        />
      </FadeIn>
    </div>
  </section>
);
