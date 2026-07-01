import Link from "next/link";

type MoodItemProps = {
  index: string;
  title: string;
  href: string;
};

export function MoodItem({ index, title, href }: MoodItemProps) {
  return (
    <Link
      href={href}
      className="group grid min-h-17 grid-cols-[3rem_1fr_2rem] items-center gap-3 border-t border-[var(--line-dark)] py-4 last:border-b md:min-h-20 md:grid-cols-[4rem_1fr_3rem] md:gap-5"
    >
      <span className="type-meta text-[var(--lemon)]">{index}</span>
      <span className="type-section break-words text-[var(--candle)]">{title}</span>
      <span className="justify-self-end text-2xl leading-none text-[var(--lemon)] transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
