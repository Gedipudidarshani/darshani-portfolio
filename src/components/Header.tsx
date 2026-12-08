"use client";

import { useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";
import { OPEN_PALETTE_EVENT } from "@/lib/palette";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent">~/</span>
          {profile.name.split(" ")[1].toLowerCase()}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.slice(1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label="Open command palette"
            className="hidden h-9 items-center gap-2 rounded-md border border-line px-3 font-mono text-xs text-muted transition-colors hover:text-fg sm:inline-flex"
          >
            <Command size={14} aria-hidden />
            <span>Ctrl K</span>
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted hover:text-fg md:hidden"
          >
            {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-bg px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sm text-muted hover:bg-surface-2 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
                }}
                className="w-full rounded-md px-2 py-2.5 text-left text-sm text-muted hover:bg-surface-2 hover:text-fg"
              >
                Quick navigation…
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
