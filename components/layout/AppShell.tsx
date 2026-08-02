"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { SiteNav } from "@/components/nav/SiteNav";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isApp = pathname.startsWith("/app");
  const hideFooter = pathname === "/login" || isApp;

  if (isApp) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteNav />
      <main>{children}</main>
      {hideFooter ? null : <SiteFooter />}
    </>
  );
}
