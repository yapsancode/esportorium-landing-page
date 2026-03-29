import React, { useState, useEffect } from 'react';
import { Logo } from "../ui/logo";
import { Button } from "../ui/button";

export const Navbar = ({ onJoinWaitlist }: { onJoinWaitlist: () => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 md:px-10 py-5 border-b ${scrolled ? 'bg-background/90 backdrop-blur-xl border-border' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Logo />
        <Button onClick={onJoinWaitlist} className="hidden sm:flex">Join Waitlist</Button>
      </div>
    </nav>
  );
};
