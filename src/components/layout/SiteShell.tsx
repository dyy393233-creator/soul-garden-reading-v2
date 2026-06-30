import type { ReactNode } from "react";

import { siteInfo } from "@/data";

import { Header } from "./Header";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="site-root">
      <Header />
      <main>{children}</main>
      <footer className="site-footer border-t border-[var(--line-dark)]">
        <div className="site-container type-caption flex flex-col gap-2 py-6 text-[rgba(247,243,244,0.78)]">
          <p>{siteInfo.name}</p>
          <p>{siteInfo.description}</p>
        </div>
      </footer>
    </div>
  );
}
