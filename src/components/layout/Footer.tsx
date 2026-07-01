import Link from "next/link";

const footerNav = [
  { label: "DAILY", href: "/daily" },
  { label: "WEEKLY", href: "/weekly" },
  { label: "MOOD", href: "/mood" },
  { label: "ARCHIVE", href: "/archive" },
  { label: "ABOUT", href: "/about" },
];

const socialLinks = [
  { label: "WECHAT", href: "#contact" },
  { label: "INSTAGRAM", href: "#contact" },
  { label: "EMAIL", href: "mailto:hello@soulgarden.local" },
];

export function Footer() {
  return (
    <footer id="contact" className="site-footer border-t border-[var(--line-dark)]">
      <div className="site-container py-8 sm:py-12">
        <div className="grid gap-8 border-t border-[var(--line-dark)] pt-6 md:grid-cols-[1fr_1.3fr] lg:grid-cols-[1fr_1.2fr_0.8fr]">
          <div>
            <p className="type-meta text-[var(--lemon)]">Issue 001</p>
            <div className="mt-5 sm:mt-6">
              <p className="type-section text-[var(--candle)]">SOUL GARDEN</p>
              <p className="type-caption mt-1 text-[rgba(247,243,244,0.72)]">
                灵魂新艺园
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
            <nav aria-label="页脚栏目导航">
              <p className="type-meta mb-3 text-[rgba(247,243,244,0.52)] sm:mb-4">
                Sections
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {footerNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="type-meta inline-flex min-h-11 min-w-11 items-center text-[var(--candle)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="页脚社交链接">
              <p className="type-meta mb-3 text-[rgba(247,243,244,0.52)] sm:mb-4">
                Contact
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {socialLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="type-meta inline-flex min-h-11 min-w-11 items-center text-[var(--candle)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-[var(--line-dark)] pt-6 sm:flex-row sm:items-end sm:justify-between md:col-span-2 lg:col-span-1 lg:border-t-0 lg:pt-0">
            <p className="type-meta text-[var(--lemon)]">© 2026</p>
            <p className="type-caption max-w-56 text-[rgba(247,243,244,0.62)] sm:text-right">
              Reading journal for slower attention.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
