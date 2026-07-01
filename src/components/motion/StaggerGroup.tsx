"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { Children, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  as?: ElementType;
  itemAs?: ElementType;
  delayMs?: number;
  staggerMs?: number;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StaggerGroup({
  children,
  className,
  itemClassName,
  as: Component = "div",
  itemAs: ItemComponent = "div",
  delayMs = 0,
  staggerMs = 80,
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.18 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <Component ref={ref} className={className} data-visible={isVisible}>
      {Children.map(children, (child, index) => (
        <ItemComponent
          key={index}
          className={cn("stagger-item", itemClassName)}
          style={
            {
              "--reveal-delay": `${delayMs + index * staggerMs}ms`,
            } as CSSProperties
          }
        >
          {child}
        </ItemComponent>
      ))}
    </Component>
  );
}
