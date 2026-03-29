import React from 'react';
import { SectionTag } from "../ui/section-tag";
import { Button } from "../ui/button";
import { PerkItem } from "../ui/perk-item";
import { FadeIn } from "../animations/fade-in";
import { TextReveal } from "../animations/text-reveal";

export const WhoItsFor = ({ onJoinWaitlist }: { onJoinWaitlist: () => void }) => (
  <section className="bg-surface py-24 md:py-32">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="mb-16">
        <SectionTag>Who It's For</SectionTag>
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] mb-4 text-balance">
          <TextReveal split="words">Your Role. Your Arena.</TextReveal>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 border border-border rounded-xl overflow-hidden bg-white">
        {/* Organizers */}
        <FadeIn delay={0.2} duration={1} yOffset={30} className="p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-border h-full flex flex-col justify-between">
          <div>
            <SectionTag>For Organizers</SectionTag>
            <h3 className="text-3xl md:text-4xl mb-6">
              <TextReveal split="words" delay={0.3}>Run Tournaments Like a Pro.</TextReveal>
            </h3>
            <p className="font-sans text-text-secondary text-lg mb-10 leading-relaxed">
              Stop juggling WhatsApp groups, spreadsheets, and manual brackets. 
              Esportorium gives you a proper stage to run events your players will remember.
            </p>
            <div className="space-y-4 mb-12">
              <PerkItem>Create unlimited free tournaments</PerkItem>
              <PerkItem>Manage registrations in one place</PerkItem>
              <PerkItem>Auto-generate brackets instantly</PerkItem>
              <PerkItem>Handle disputes professionally</PerkItem>
              <PerkItem>Custom branding on Pro plan</PerkItem>
            </div>
          </div>
          <Button onClick={onJoinWaitlist} variant="primary">Start as Organizer</Button>
        </FadeIn>

        {/* Players */}
        <FadeIn delay={0.4} duration={1} yOffset={30} className="p-8 md:p-16 h-full flex flex-col justify-between">
          <div>
            <SectionTag>For Players</SectionTag>
            <h3 className="text-3xl md:text-4xl mb-6">
              <TextReveal split="words" delay={0.5}>Compete. Rise. Repeat.</TextReveal>
            </h3>
            <p className="font-sans text-text-secondary text-lg mb-10 leading-relaxed">
              Find tournaments in your state, register with one click, track your match history, 
              and climb the ranks. Your tournament career, all in one place.
            </p>
            <div className="space-y-4 mb-12">
              <PerkItem>Browse open tournaments near you</PerkItem>
              <PerkItem>Register solo or with your team</PerkItem>
              <PerkItem>Track your match history and drafts</PerkItem>
              <PerkItem>Raise disputes with evidence</PerkItem>
              <PerkItem>Free to join and compete</PerkItem>
            </div>
          </div>
          <Button onClick={onJoinWaitlist} variant="secondary">Start as Player</Button>
        </FadeIn>
      </div>
    </div>
  </section>
);

