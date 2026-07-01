import type { ReactNode } from "react";

import { Footer } from "./Footer";
import { Header } from "./Header";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="site-root">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
