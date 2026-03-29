import React from 'react';
import { SectionTag } from "../ui/section-tag";
import { Step } from "../ui/step";
import { FadeIn } from "../animations/fade-in";
import { TextReveal } from "../animations/text-reveal";

export const HowItWorks = () => (
  <section className="py-24 md:py-32 bg-background">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="mb-16">
        <SectionTag>How It Works</SectionTag>
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] mb-4 text-balance">
          <TextReveal split="words">Simple. Fast. Serious.</TextReveal>
        </h2>
      </div>

      <FadeIn stagger={0.15} yOffset={30} className="max-w-3xl">
        <Step 
          number="01"
          title="Create Your Tournament"
          description="Set your format, max teams, prize pool, and region. Private or public. Takes under 2 minutes."
        />
        <Step 
          number="02"
          title="Players Register"
          description="Share your tournament link. Players sign up directly. The platform handles capacity and duplicate checks."
        />
        <Step 
          number="03"
          title="Generate the Bracket"
          description="One click. Bracket is seeded automatically. Byes handled if teams aren't a power of 2."
        />
        <Step 
          number="04"
          title="Play & Report Scores"
          description="Report game results with hero drafts. Winners advance automatically. Finals crowned instantly."
        />
      </FadeIn>
    </div>
  </section>
);

