"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, profile } from "@/content/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-ink/90 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" className="font-mono text-sm text-bone" aria-label="Home">
          {profile.brandLeft}
          <span className="text-ember">.</span>
          {profile.brandRight}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link, i) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 py-1 font-mono text-[0.8rem] transition-colors",
                  active ? "text-bone" : "text-muted hover:text-bone"
                )}
              >
                <span
                  className={cn(
                    "text-[0.65rem] tabular-nums",
                    active ? "text-ember" : "text-muted"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden rounded-md border border-line px-4 py-2 font-mono text-[0.8rem] text-bone transition-colors hover:border-ember hover:text-ember md:inline-block"
          >
            Get in touch
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center text-bone md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ink px-6 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link, i) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 py-3 font-mono text-sm transition-colors",
                    active ? "text-bone" : "text-muted hover:text-bone"
                  )}
                >
                  <span className="text-[0.65rem] tabular-nums text-ember/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-3 rounded-md border border-ember/50 bg-ember/10 px-4 py-3 text-center font-mono text-sm text-bone transition-colors hover:border-ember hover:bg-ember/20"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
