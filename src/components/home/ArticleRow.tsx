import Image from "next/image";
import Link from "next/link";

type ArticleRowProps = {
  index: string;
  category: string;
  title: string;
  readingTime: string;
  previewImage: string;
  previewAlt: string;
  href: string;
};

export function ArticleRow({
  index,
  category,
  title,
  readingTime,
  previewImage,
  previewAlt,
  href,
}: ArticleRowProps) {
  return (
    <Link
      href={href}
      className="group relative grid min-h-24 grid-cols-[3rem_1fr_auto] gap-x-3 border-t border-[var(--line-light)] py-4 last:border-b md:min-h-28 md:grid-cols-[4.5rem_11rem_minmax(0,1fr)_7rem_2rem] md:items-center md:gap-x-6"
    >
      <span className="type-meta pt-1 text-[var(--ocean-blue)] md:pt-0">
        {index}
      </span>

      <span className="type-caption col-start-2 text-[rgba(23,32,21,0.58)] md:col-start-2">
        {category}
      </span>

      <span className="type-section hover-title-shift col-span-2 col-start-2 mt-1 break-words text-[var(--blackish-green)] md:col-span-1 md:col-start-3 md:mt-0">
        {title}
      </span>

      <span className="type-meta col-start-3 row-start-1 justify-self-end pt-1 text-[rgba(23,32,21,0.58)] md:col-start-4 md:row-auto md:justify-self-end md:pt-0">
        {readingTime}
      </span>

      <span className="hover-arrow-shift col-start-3 row-start-2 self-end justify-self-end text-2xl leading-none text-[var(--matcha)] md:col-start-5 md:row-auto md:self-center">
        →
      </span>

      <span className="pointer-events-none absolute right-12 top-1/2 z-10 hidden h-44 w-32 -translate-y-1/2 border border-[var(--line-light)] bg-[var(--paper)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
        <Image
          src={previewImage}
          alt={previewAlt}
          fill
          sizes="128px"
          className="object-cover"
        />
      </span>
    </Link>
  );
}
