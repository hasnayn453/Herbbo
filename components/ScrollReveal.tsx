"use client";

import React, { useEffect, useState, useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  threshold?: number;
  once?: boolean;
  delay?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  threshold = 0.15,
  once = true,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
          } else {
            setIsVisible(true);
          }
          if (once) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold },
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, once, delay]);

  return (
    <div
      ref={ref}
      className={`
        ${className}
        motion-safe:transition-all
        motion-safe:duration-500
        motion-safe:ease-out
        ${isVisible || !once ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
    >
      {children}
    </div>
  );
}

export function StaggeredReveal({
  children,
  threshold = 0.15,
  once = true,
  staggerDelay = 100,
  className = "",
}: {
  children: React.ReactNode;
  threshold?: number;
  once?: boolean;
  staggerDelay?: number;
  className?: string;
}) {
  const childrenArray = React.Children.toArray(children);
  
  return (
    <div className={className}>
      {childrenArray.map((child, index) => (
        <ScrollReveal
          key={React.isValidElement(child) ? child.key || index : index}
          threshold={threshold}
          once={once}
          delay={index * staggerDelay}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}