"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

import { HeaderNavItem, MobileMenu } from "./MobileMenu";

const navItems: HeaderNavItem[] = [
  { label: "DAILY", helper: "每日", href: "/#daily" },
  { label: "WEEKLY", helper: "书单", href: "/#weekly-books" },
  { label: "MOOD", helper: "心情", href: "/#mood-reading" },
  { label: "ARCHIVE", helper: "档案", href: "/#archive" },
  { label: "ABOUT", helper: "关于", href: "/about" },
  { label: "SEARCH", helper: "搜索", href: "/#search" },
];

function isCurrentItem(pathname: string, item: HeaderNavItem) {
  if (item.href === "/about") {
    return pathname === "/about";
  }

  if (pathname === "/" && item.href === "/#daily") {
    return true;
  }

  return false;
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[var(--line-light)] bg-[var(--paper)]">
      <div className="site-container flex min-h-20 items-center justify-between gap-8">
        <Link href="/" className="flex min-h-11 flex-col justify-center">
          <span className="type-meta text-[var(--ink)]">SOUL GARDEN</span>
          <span className="text-xs leading-tight text-[rgba(23,32,21,0.58)]">
            灵魂新艺园
          </span>
        </Link>

        <nav
          className="hidden items-stretch gap-7 md:flex"
          aria-label="主导航"
        >
          {navItems.map((item) => {
            const isCurrent = isCurrentItem(pathname, item);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex min-h-11 flex-col justify-center pt-1 text-left"
                aria-current={isCurrent ? "page" : undefined}
              >
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--ink)] transition-transform",
                    isCurrent
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                  aria-hidden="true"
                />
                <span className="type-meta text-[var(--ink)]">
                  {item.label}
                </span>
                <span className="text-[10px] leading-none text-[rgba(23,32,21,0.5)]">
                  {item.helper}
                </span>
              </Link>
            );
          })}
        </nav>

        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
