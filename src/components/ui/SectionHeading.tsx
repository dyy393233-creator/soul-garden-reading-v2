import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className="space-y-2">
      <p
        className={cn(
          "type-meta",
          isDark ? "text-[var(--lemon)]" : "text-[var(--tree-green)]",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "type-section max-w-3xl",
          isDark ? "text-[var(--candle)]" : "text-[var(--ink)]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "type-body max-w-2xl",
            isDark ? "text-[rgba(247,243,244,0.78)]" : "text-[rgba(23,32,21,0.68)]",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
