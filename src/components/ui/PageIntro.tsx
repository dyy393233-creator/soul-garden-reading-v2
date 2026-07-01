import { cn } from "@/lib/cn";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  tone?: "paper" | "dark";
};

export function PageIntro({
  eyebrow,
  title,
  description,
  meta,
  tone = "paper",
}: PageIntroProps) {
  const isDark = tone === "dark";

  return (
    <section
      className={cn(
        "site-container border-b py-14 sm:py-18 lg:py-22",
        isDark ? "border-[var(--line-dark)]" : "border-[var(--line-light)]",
      )}
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr]">
        <div className="space-y-3">
          <p
            className={cn(
              "type-meta",
              isDark ? "text-[var(--lemon)]" : "text-[var(--ocean-blue)]",
            )}
          >
            {eyebrow}
          </p>
          {meta ? (
            <p
              className={cn(
                "type-caption",
                isDark
                  ? "text-[rgba(247,243,244,0.62)]"
                  : "text-[rgba(23,32,21,0.56)]",
              )}
            >
              {meta}
            </p>
          ) : null}
        </div>
        <div>
          <h1
            className={cn(
              "type-display max-w-5xl",
              isDark ? "text-[var(--candle)]" : "text-[var(--ink)]",
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              "type-body mt-6 max-w-3xl",
              isDark
                ? "text-[rgba(247,243,244,0.78)]"
                : "text-[rgba(23,32,21,0.68)]",
            )}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
