"use client";

import React, { useRef } from "react";
import { useGSAP, gsap } from "../../lib/gsap";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  yOffset?: number;
  as?: React.ElementType;
}

export const FadeIn = ({
  children,
  delay = 0,
  stagger = 0,
  duration = 0.8,
  className = "",
  yOffset = 30,
  as: Component = "div"
}: FadeInProps) => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Fast check: if children is an array and we want stagger, 
    // target direct children. Otherwise target the wrapper itself.
    const targets = stagger > 0 
      ? containerRef.current.children 
      : containerRef.current;

    gsap.fromTo(targets, 
      { opacity: 0, y: yOffset },
      {
        opacity: 1, 
        y: 0, 
        duration, 
        delay,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%", // Trigger right before element appears fully
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  return (
    <Component ref={containerRef} className={className}>
      {children}
    </Component>
  );
};
