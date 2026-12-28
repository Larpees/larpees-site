"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  id?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function ScrollReveal({
  id,
  className,
  ariaLabel,
  children,
}: ScrollRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealState, setRevealState] = useState<"default" | "pending" | "visible">("default");

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      setRevealState("visible");
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      setRevealState("visible");
      return;
    }

    setRevealState("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px 60px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const stateClass =
    revealState === "pending"
      ? "is-pending"
      : revealState === "visible"
        ? "is-visible"
        : "";
  const classes = ["scroll-reveal", stateClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      ref={sectionRef}
      id={id}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </section>
  );
}
