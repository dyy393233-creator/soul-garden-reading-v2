import Image from "next/image";
import Link from "next/link";

import { ImageReveal, Reveal, StaggerGroup } from "@/components/motion";

export function Hero() {
  return (
    <section className="section-paper min-h-[calc(100svh-4.5rem)] overflow-x-hidden border-b border-[var(--line-light)] py-6 sm:min-h-[calc(100vh-5rem)] sm:py-10 lg:py-12">
      <div className="site-container grid min-h-[calc(100svh-8rem)] grid-cols-6 grid-rows-[auto_auto_auto_auto_auto] gap-x-4 gap-y-5 sm:min-h-[calc(100vh-10rem)] sm:grid-cols-8 sm:gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-6">
        <Reveal
          className="col-span-3 flex items-start gap-3 border-t border-[var(--line-light)] pt-4 sm:col-span-4 sm:gap-4 lg:col-span-2 lg:row-start-1"
          delayMs={240}
        >
          <span className="type-number text-[var(--matcha)]">001</span>
          <span className="type-meta pt-1 text-[rgba(23,32,21,0.62)]">
            Reading
            <br />
            Journal
          </span>
        </Reveal>

        <Reveal
          className="type-meta col-span-3 border-t border-[var(--line-light)] pt-4 text-right text-[rgba(23,32,21,0.62)] sm:col-span-4 lg:col-span-2 lg:col-start-11 lg:row-start-1"
          delayMs={300}
        >
          29 Jun 2026
        </Reveal>

        <ImageReveal
          className="relative col-span-6 h-[38svh] min-h-64 sm:col-span-5 sm:h-[52vh] lg:col-span-6 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:h-auto lg:min-h-[620px]"
          delayMs={120}
          parallax
        >
          <Image
            src="/images/hero/editorial-hero.svg"
            alt="夏日窗边、书页、太阳和植物线条组成的电影画报主视觉"
            fill
            priority
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 62vw, 52vw"
            className="object-cover object-center"
          />
        </ImageReveal>

        <ImageReveal
          className="relative col-span-3 h-32 self-end border border-[var(--line-light)] sm:col-span-3 sm:h-44 lg:col-span-2 lg:col-start-3 lg:row-start-2 lg:h-60"
          direction="up"
          delayMs={220}
        >
          <Image
            src="/images/illustrations/wind-window-pages.svg"
            alt="风、窗户和翻开的书页组成的小型线条插画"
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 16vw"
            className="object-cover object-center"
          />
        </ImageReveal>

        <div className="col-span-6 sm:col-span-8 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-end">
          <Reveal className="type-meta mb-3 text-[var(--tree-green)] sm:mb-4" delayMs={320}>
            Daily Selection / 7 Min Read
          </Reveal>
          <StaggerGroup
            as="h1"
            itemAs="span"
            itemClassName="block"
            className="type-hero relative z-10 max-w-[8.2ch] text-[var(--ink)] sm:max-w-[9.4ch] lg:-mr-40"
            delayMs={180}
            staggerMs={70}
          >
            <span>夏至过后，</span>
            <span>时间忽然变快了</span>
          </StaggerGroup>
        </div>

        <div className="col-span-6 grid gap-4 border-t border-[var(--line-light)] pt-5 sm:col-span-8 sm:grid-cols-[1fr_auto] sm:items-end lg:col-span-12 lg:row-start-3">
          <Reveal
            className="type-body max-w-2xl text-[rgba(23,32,21,0.72)]"
            delayMs={380}
          >
            白昼开始一点点缩短。真正炎热的盛夏尚未来到，
            <br className="hidden sm:block" />
            我们却已经站在了夏天的转折点。
          </Reveal>
          <Reveal className="justify-self-start sm:justify-self-end" delayMs={440}>
            <Link
              href="/daily/summer-solstice-time-speeds-up"
              className="type-meta inline-flex min-h-11 items-center gap-3 text-[var(--ink)]"
            >
              阅读全文
              <span
                className="h-px w-12 origin-left bg-[var(--matcha)] transition-transform duration-500 ease-[var(--ease-editorial)] hover:scale-x-125"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
