"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  direction?: "left" | "up";
  delayMs?: number;
  parallax?: boolean;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function canUseParallax() {
  return window.matchMedia("(min-width: 1024px)").matches && !prefersReducedMotion();
}

export function ImageReveal({
  children,
  className,
  direction = "left",
  delayMs = 0,
  parallax = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.16 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!parallax || !canUseParallax()) {
      return;
    }

    const mediaNode = mediaRef.current;

    function updateParallax() {
      const node = ref.current;

      if (!node || !mediaNode) {
        return;
      }

      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const progress = Math.max(
        -1,
        Math.min(1, (elementCenter - viewportCenter) / viewportCenter),
      );

      mediaNode.style.transform = `translate3d(0, ${progress * -30}px, 0)`;
    }

    function onScroll() {
      if (frameRef.current !== null) {
        return;
      }

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        updateParallax();
      });
    }

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      if (mediaNode) {
        mediaNode.style.transform = "";
      }
    };
  }, [parallax]);

  return (
    <div
      ref={ref}
      className={cn("image-reveal", className)}
      data-visible={isVisible}
      data-direction={direction}
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
    >
      <div ref={mediaRef} className="image-reveal-media">
        {children}
      </div>
    </div>
  );
}
