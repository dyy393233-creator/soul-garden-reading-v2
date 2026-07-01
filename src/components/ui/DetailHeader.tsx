import { SafeImage } from "@/components/ui/SafeImage";
import type { ImageAsset } from "@/types/content";

type DetailHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: string[];
  image?: ImageAsset;
};

export function DetailHeader({
  eyebrow,
  title,
  subtitle,
  meta,
  image,
}: DetailHeaderProps) {
  return (
    <header className="site-container grid gap-7 border-b border-[var(--line-light)] py-10 sm:gap-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
      <div>
        <p className="type-meta text-[var(--ocean-blue)]">{eyebrow}</p>
        <h1 className="type-display mt-4 max-w-5xl break-words text-[var(--ink)] sm:mt-5">
          {title}
        </h1>
        <p className="type-body mt-5 max-w-3xl text-[rgba(23,32,21,0.68)] sm:mt-6">
          {subtitle}
        </p>
        <dl className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line-light)] pt-4 sm:mt-8 sm:gap-x-6">
          {meta.map((item) => (
            <div key={item}>
              <dt className="sr-only">Meta</dt>
              <dd className="type-meta text-[rgba(23,32,21,0.58)]">{item}</dd>
            </div>
          ))}
        </dl>
      </div>
      {image ? (
        <div className="relative min-h-[280px] overflow-hidden sm:min-h-[420px]">
          <SafeImage
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) calc(100vw - 40px), 42vw"
            priority
          />
        </div>
      ) : null}
    </header>
  );
}
