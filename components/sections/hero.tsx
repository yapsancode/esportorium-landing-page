import React, { useRef } from 'react';
import { ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import { useGSAP, gsap } from "../../lib/gsap";

interface HeroProps {
  email: string;
  setEmail: (email: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const Hero = ({ email, setEmail, onSubmit }: HeroProps) => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.hero-anim');

    gsap.fromTo(elements,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
      }
    );

    gsap.fromTo("img.hero-anim",
      { scale: 1.05 },
      { scale: 1, duration: 1.2, ease: "power2.out" }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--color-terra) 1px, transparent 1px), linear-gradient(90deg, var(--color-terra) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="hero-anim">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-terra-subtle border border-terra-border mb-8">
                <span className="font-sans font-medium text-[0.75rem] tracking-[0.05em] uppercase text-terra">
                  Malaysia's MLBB Tournament Platform — Coming Soon
                </span>
              </div>
            </div>

            <h1 className="hero-anim text-[clamp(4.5rem,11vw,9rem)] leading-[0.9] mb-8">
              Enter <br />
              <span className="text-terra">The Arena.</span>
            </h1>

            <p className="hero-anim font-sans text-text-secondary text-[1.1rem] md:text-[1.25rem] leading-relaxed mb-10 max-w-2xl text-balance">
              Esportorium is the tournament platform built for Mobile Legends
              organizers in Malaysia. No more WhatsApp brackets. No more Google
              Forms. Just pure competition.
            </p>

            <form
              onSubmit={onSubmit}
              className="hero-anim flex flex-col sm:flex-row gap-3 mb-16 max-w-lg"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white border border-border rounded-[4px] px-5 py-4 font-sans text-[0.95rem] focus:border-terra focus:outline-none transition-colors"
              />
              <Button type="submit" className="whitespace-nowrap">Claim Your Spot</Button>
            </form>

            <div className="hero-anim grid grid-cols-3 gap-8 md:gap-16 max-w-xl">
              <div>
                <div className="font-display text-3xl md:text-4xl text-terra mb-1">BO5</div>
                <div className="font-sans text-[0.7rem] text-text-tertiary uppercase tracking-widest font-bold">Match Formats</div>
              </div>
              <div>
                <div className="font-display text-3xl md:text-4xl text-terra mb-1">100%</div>
                <div className="font-sans text-[0.7rem] text-text-tertiary uppercase tracking-widest font-bold">Built for MY</div>
              </div>
              <div>
                <div className="font-display text-3xl md:text-4xl text-terra mb-1">FREE</div>
                <div className="font-sans text-[0.7rem] text-text-tertiary uppercase tracking-widest font-bold">To Start</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block h-[600px]">
            <img
              src="/images/srgplayers.jpg"
              alt="Tournament player"
              className="hero-anim object-cover object-top w-full h-full rounded-lg"
              style={{ maskImage: "linear-gradient(to left, black 50%, transparent 100%)", WebkitMaskImage: "linear-gradient(to left, black 50%, transparent 100%)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

