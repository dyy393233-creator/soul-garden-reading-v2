import Link from "next/link";

import { cn } from "@/lib/cn";

export type IndexListItem = {
  href: string;
  number: string;
  eyebrow: string;
  title: string;
  meta: string;
  description?: string;
};

type IndexListProps = {
  items: IndexListItem[];
  ariaLabel: string;
  tone?: "paper" | "dark";
};

export function IndexList({ items, ariaLabel, tone = "paper" }: IndexListProps) {
  const isDark = tone === "dark";

  return (
    <nav className="site-container py-7 sm:py-12" aria-label={ariaLabel}>
      <div
        className={cn(
          "border-t",
          isDark ? "border-[var(--line-dark)]" : "border-[var(--line-light)]",
        )}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group grid min-h-24 gap-2 border-b py-5 transition-colors duration-500 ease-[var(--ease-editorial)] sm:grid-cols-[72px_140px_1fr_auto] sm:items-center sm:gap-3",
              isDark
                ? "border-[var(--line-dark)] text-[var(--candle)] hover:text-white"
                : "border-[var(--line-light)] text-[var(--ink)] hover:text-[var(--klein-blue)]",
            )}
          >
            <span className="type-section mobile-index-number text-[var(--ocean-blue)]">
              {item.number}
            </span>
            <span
              className={cn(
                "type-caption",
                isDark ? "text-[rgba(247,243,244,0.64)]" : "text-[rgba(23,32,21,0.58)]",
              )}
            >
              {item.eyebrow}
            </span>
            <span>
              <span className="type-section block break-words hover-title-shift">
                {item.title}
              </span>
              {item.description ? (
                <span
                  className={cn(
                    "type-caption mt-2 block max-w-3xl",
                    isDark
                      ? "text-[rgba(247,243,244,0.64)]"
                      : "text-[rgba(23,32,21,0.58)]",
                  )}
                >
                  {item.description}
                </span>
              ) : null}
            </span>
            <span className="flex min-h-11 items-center gap-4 sm:justify-end">
              <span className="type-meta">{item.meta}</span>
              <span className="type-section hover-arrow-shift text-[var(--matcha)]">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
