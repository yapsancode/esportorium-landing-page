import React, { forwardRef } from 'react';
import { User, Mail, CheckCircle2 } from "lucide-react";
import { SectionTag } from "../ui/section-tag";
import { Button } from "../ui/button";
import { FadeIn } from "../animations/fade-in";
import { TextReveal } from "../animations/text-reveal";

interface WaitlistProps {
  email: string;
  setEmail: (email: string) => void;
  isSubmitted: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const Waitlist = forwardRef<HTMLDivElement, WaitlistProps>(
  ({ email, setEmail, isSubmitted, onSubmit }, ref) => (
    <section ref={ref} className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <SectionTag>Early Access</SectionTag>
          
          <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] mb-6 text-balance">
            <TextReveal split="words">Secure Your Spot Now.</TextReveal>
          </h2>
          
          <FadeIn delay={0.2}>
            <p className="font-sans text-text-secondary text-lg mb-12">
              Be first to access Esportorium when we launch. 
              Organizers on the waitlist get 3 months of Pro — free.
            </p>
          </FadeIn>

          {!isSubmitted ? (
            <FadeIn delay={0.3} yOffset={20}>
              <form 
                onSubmit={onSubmit}
                className="bg-white border border-border p-8 md:p-10 rounded-xl shadow-sm text-left max-w-lg mx-auto"
              >
                <div className="space-y-5">
                  <div>
                    <label className="block font-sans font-medium text-[0.85rem] text-text-primary mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe"
                        className="w-full bg-background/30 border border-border rounded-[4px] pl-11 pr-4 py-3.5 font-sans text-[0.95rem] focus:border-terra focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans font-medium text-[0.85rem] text-text-primary mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" size={18} />
                      <input 
                        type="email" 
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-background/30 border border-border rounded-[4px] pl-11 pr-4 py-3.5 font-sans text-[0.95rem] focus:border-terra focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans font-medium text-[0.85rem] text-text-primary mb-2">I am a...</label>
                      <select className="w-full bg-background/30 border border-border rounded-[4px] px-4 py-3.5 font-sans text-[0.95rem] focus:border-terra focus:outline-none appearance-none cursor-pointer">
                        <option>Organizer</option>
                        <option>Player</option>
                        <option>Both</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-sans font-medium text-[0.85rem] text-text-primary mb-2">State</label>
                      <select className="w-full bg-background/30 border border-border rounded-[4px] px-4 py-3.5 font-sans text-[0.95rem] focus:border-terra focus:outline-none appearance-none cursor-pointer">
                        <option>Selangor</option>
                        <option>Kuala Lumpur</option>
                        <option>Johor</option>
                        <option>Penang</option>
                        <option>Perak</option>
                        <option>Sabah</option>
                        <option>Sarawak</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button type="submit" variant="full">Enter the Arena</Button>
                    <p className="mt-6 text-center text-[0.8rem] text-text-tertiary">
                      No spam. We'll only reach out when Esportorium is ready.
                    </p>
                  </div>
                </div>
              </form>
            </FadeIn>
          ) : (
            <FadeIn>
              <div className="bg-white border border-border p-12 rounded-xl shadow-sm max-w-lg mx-auto">
                <div className="w-16 h-16 bg-terra-subtle text-terra rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-3xl mb-4">You're in.</h3>
                <p className="font-sans text-text-secondary leading-relaxed">
                  Welcome to the arena — we'll be in touch when Esportorium goes live.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  )
);

