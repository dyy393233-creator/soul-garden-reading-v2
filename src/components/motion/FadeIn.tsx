import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type FadeInProps = {
  children: ReactNode;
  className?: string;
};

export function FadeIn({ children, className }: FadeInProps) {
  return (
    <div className={cn("motion-safe:animate-[fade-in_500ms_ease-out]", className)}>
      {children}
    </div>
  );
}
