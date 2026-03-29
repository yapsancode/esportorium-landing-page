"use client";

import React, { useState, useRef } from "react";
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { Hero } from "../components/sections/hero";
import { Features } from "../components/sections/features";
import { HowItWorks } from "../components/sections/how-it-works";
import { WhoItsFor } from "../components/sections/who-its-for";
import { ComingSoon } from "../components/sections/coming-soon";
import { Waitlist } from "../components/sections/waitlist";

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const waitlistRef = useRef<HTMLDivElement>(null);

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToWaitlist();
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background selection:bg-terra-subtle selection:text-terra">
      <Navbar onJoinWaitlist={scrollToWaitlist} />
      
      <Hero 
        email={email} 
        setEmail={setEmail} 
        onSubmit={handleHeroSubmit} 
      />
      
      <Features />
      
      <HowItWorks />
      
      <WhoItsFor onJoinWaitlist={scrollToWaitlist} />
      
      <ComingSoon />
      
      <Waitlist 
        ref={waitlistRef}
        email={email}
        setEmail={setEmail}
        isSubmitted={isSubmitted}
        onSubmit={handleWaitlistSubmit}
      />
      
      <Footer />
    </div>
  );
}
