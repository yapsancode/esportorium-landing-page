"use client";

import React, { useRef } from "react";
import { useGSAP, gsap } from "../../lib/gsap";

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  split?: "words" | "line";
  stagger?: number;
  as?: React.ElementType;
}

export const TextReveal = ({
  children,
  className = "",
  delay = 0,
  split = "line",
  stagger = 0.04,
  as: Component = "span"
}: TextRevealProps) => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const targets = split === "words" 
      ? containerRef.current.querySelectorAll('.reveal-word')
      : containerRef.current.querySelectorAll('.reveal-line');

    if (targets.length === 0) return;

    gsap.fromTo(targets,
      { y: "115%", rotation: typeof window !== "undefined" && window.innerWidth > 768 ? 2 : 0 },
      {
        y: "0%",
        rotation: 0,
        duration: 0.9,
        delay,
        stagger: split === "words" ? stagger : 0,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 95%", // Re-trigger slightly lower to catch immediately visible ones
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  if (split === "words") {
    return (
      <Component ref={containerRef} className={`inline-block align-top ${className}`}>
        {children.split(/(\s+)/).map((word, i) => {
          if (word.trim() === '') return <span key={i} className="whitespace-pre">{word}</span>;
          return (
            <span key={i} className="inline-block overflow-hidden align-bottom relative mr-[[-0.1em]]">
              <span className="inline-block reveal-word origin-top-left">{word}</span>
            </span>
          );
        })}
      </Component>
    );
  }

  // Line reveal
  return (
    <Component ref={containerRef} className={`inline-block overflow-hidden align-bottom relative ${className}`}>
      <span className="inline-block reveal-line origin-top-left">{children}</span>
    </Component>
  );
};
