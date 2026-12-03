"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface LandingMotionShellProps {
  children: ReactNode;
}

export function LandingMotionShell({ children }: LandingMotionShellProps) {
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from('[data-reveal="hero"]', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        const groups = gsap.utils.toArray<HTMLElement>("[data-reveal-group]");
        groups.forEach((group) => {
          const items = group.querySelectorAll("[data-reveal-item]");
          if (items.length === 0) return;

          gsap.from(items, {
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
            y: 26,
            opacity: 0,
            duration: 0.78,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        });

        gsap.from("[data-reveal-image]", {
          scale: 1.04,
          duration: 1.15,
          ease: "power2.out",
          clearProps: "transform",
        });

        if (typeof document !== "undefined" && document.fonts?.ready) {
          document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
          });
        }
      });

      return () => mm.revert();
    },
    { scope: mainRef }
  );

  return (
    <main ref={mainRef} className="relative">
      <div
        className="editorial-grain fixed inset-0 z-30 opacity-[0.025] pointer-events-none"
        aria-hidden="true"
      />
      {children}
    </main>
  );
}
