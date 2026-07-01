import type { ReactNode } from "react";

type ReadableContentProps = {
  children: ReactNode;
};

export function ReadableContent({ children }: ReadableContentProps) {
  return (
    <article className="site-container py-10 sm:py-14">
      <div className="mx-auto w-full max-w-[740px] space-y-8 text-[var(--ink)]">
        {children}
      </div>
    </article>
  );
}
