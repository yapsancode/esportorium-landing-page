import React from 'react';
import { Layout, Activity, Users, ShieldCheck, Globe, MapPin } from "lucide-react";
import { SectionTag } from "../ui/section-tag";
import { FeatureCard } from "../ui/feature-card";
import { FadeIn } from "../animations/fade-in";
import { TextReveal } from "../animations/text-reveal";

export const Features = () => (
  <section className="bg-surface py-24 md:py-32">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="mb-16">
        <SectionTag>Platform Features</SectionTag>
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] mb-4">
          <TextReveal split="words">Built Different.</TextReveal>
        </h2>
        <FadeIn delay={0.2} yOffset={20}>
          <p className="font-sans text-text-secondary text-lg max-w-xl">
            Everything a Malaysian ML organizer needs, nothing they don't.
          </p>
        </FadeIn>
      </div>

      <FadeIn stagger={0.1} yOffset={40} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard 
          icon={Layout}
          title="Smart Brackets"
          description="Single elimination, BO1, BO3, BO5. Auto-generates brackets and advances winners. No manual work."
        />
        <FeatureCard 
          icon={Activity}
          title="Hero Draft Tracking"
          description="Track picks and bans per game, per phase. Built specifically for MLBB's draft system."
        />
        <FeatureCard 
          icon={Users}
          title="Player Registration"
          description="Players sign up directly on the platform. No forms, no DMs. Capacity limits enforced automatically."
        />
        <FeatureCard 
          icon={ShieldCheck}
          title="Dispute Resolution"
          description="Players raise disputes with evidence. Moderators review and resolve. Scores reset cleanly."
        />
        <FeatureCard 
          icon={Globe}
          title="Live Results"
          description="Real-time bracket updates as scores are reported. Spectators always know what's happening."
        />
        <FeatureCard 
          icon={MapPin}
          title="Built for Malaysia"
          description="Designed for the SEA esports scene. State-level filtering, local time zones, Malaysian context."
        />
      </FadeIn>
    </div>
  </section>
);

