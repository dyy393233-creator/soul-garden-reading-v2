"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { cn } from "@/lib/cn";

export type HeaderNavItem = {
  label: string;
  helper: string;
  href: string;
};

type MobileMenuProps = {
  items: HeaderNavItem[];
};

function isCurrentItem(pathname: string, item: HeaderNavItem) {
  if (item.href === "/about") {
    return pathname === "/about";
  }

  if (pathname === "/" && item.href === "/#daily") {
    return true;
  }

  return false;
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="type-meta flex min-h-11 items-center border-l border-[var(--line-light)] px-4 text-[var(--ink)]"
        aria-controls={menuId}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        MENU
      </button>

      {isOpen ? (
        <div
          id={menuId}
          className="fixed inset-0 z-50 flex min-h-dvh flex-col bg-[var(--klein-blue)] text-[var(--candle)]"
        >
          <div className="site-container flex min-h-20 items-center justify-between border-b border-[var(--line-dark)]">
            <Link
              href="/"
              className="flex min-h-11 flex-col justify-center"
              onClick={() => setIsOpen(false)}
            >
              <span className="type-meta text-[var(--candle)]">SOUL GARDEN</span>
              <span className="text-xs text-[rgba(247,243,244,0.7)]">
                灵魂新艺园
              </span>
            </Link>
            <button
              type="button"
              className="type-meta min-h-11 px-1 text-[var(--lemon)]"
              onClick={() => setIsOpen(false)}
            >
              CLOSE
            </button>
          </div>

          <nav
            className="site-container flex flex-1 flex-col justify-center py-8"
            aria-label="移动端主导航"
          >
            {items.map((item) => {
              const isCurrent = isCurrentItem(pathname, item);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group grid min-h-16 grid-cols-[24px_1fr] items-center border-b border-[var(--line-dark)] py-3"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span
                    className={cn(
                      "h-2 w-2 bg-transparent",
                      isCurrent && "bg-[var(--lemon)]",
                    )}
                    aria-hidden="true"
                  />
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="type-section text-[var(--candle)]">
                      {item.label}
                    </span>
                    <span className="text-xs text-[rgba(247,243,244,0.62)]">
                      {item.helper}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
