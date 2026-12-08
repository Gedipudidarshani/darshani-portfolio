"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, FileText, Mail, Moon, Search, Sun, Hash } from "lucide-react";
import type { ComponentType } from "react";
import { Github, Linkedin, type IconProps } from "./BrandIcons";
import { navItems, profile } from "@/data/portfolio";
import { OPEN_PALETTE_EVENT } from "@/lib/palette";
import { setTheme, useTheme } from "@/lib/theme";

interface Action {
  id: string;
  label: string;
  group: "Navigate" | "Links" | "Preferences";
  icon: ComponentType<IconProps>;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  if (!open) return null;
  return <PaletteDialog onClose={() => setOpen(false)} />;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // Restore focus to the previously focused element when the dialog closes.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    return () => previous?.focus?.();
  }, []);

  const actions = useMemo<Action[]>(() => {
    const goto = (id: string) => () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    const open = (url: string, newTab = true) => () => {
      if (newTab) window.open(url, "_blank", "noopener,noreferrer");
      else window.location.href = url;
    };
    return [
      ...navItems.map<Action>((n) => ({
        id: `nav-${n.id}`,
        label: `Go to ${n.label}`,
        group: "Navigate",
        icon: Hash,
        run: goto(n.id),
      })),
      { id: "github", label: "Open GitHub", group: "Links", icon: Github, run: open(profile.links.github) },
      { id: "linkedin", label: "Open LinkedIn", group: "Links", icon: Linkedin, run: open(profile.links.linkedin) },
      { id: "email", label: `Email ${profile.links.email}`, group: "Links", icon: Mail, run: open(`mailto:${profile.links.email}`, false) },
      { id: "resume", label: "Open résumé (PDF)", group: "Links", icon: FileText, run: open(profile.links.resume) },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Preferences",
        icon: theme === "dark" ? Sun : Moon,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
    ];
  }, [theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? actions.filter((a) => a.label.toLowerCase().includes(q)) : actions;
  }, [actions, query]);

  const active = Math.min(index, Math.max(filtered.length - 1, 0));

  const run = (action: Action | undefined) => {
    if (!action) return;
    onClose();
    // Let the dialog unmount (and focus restore) before navigating.
    setTimeout(action.run, 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((active + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((active - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  };

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-muted" aria-hidden />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
            aria-label="Search commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            placeholder="Jump to a section or run a command…"
            className="h-12 w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">Esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" ref={listRef} className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">No matching commands.</li>
          )}
          {filtered.map((a, i) => {
            const Icon = a.icon;
            const selected = i === active;
            return (
              <li
                key={a.id}
                id={`palette-${a.id}`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setIndex(i)}
                onClick={() => run(a)}
                className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm ${
                  selected ? "bg-surface-2 text-fg" : "text-muted"
                }`}
              >
                <Icon size={15} aria-hidden className={selected ? "text-accent" : ""} />
                <span className="flex-1">{a.label}</span>
                <span className="font-mono text-[11px] text-muted">{a.group}</span>
                {selected && <CornerDownLeft size={13} aria-hidden className="text-muted" />}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
