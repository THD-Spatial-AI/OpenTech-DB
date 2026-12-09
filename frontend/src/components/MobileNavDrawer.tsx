/**
 * components/MobileNavDrawer.tsx
 * ───────────────────────────────
 * Hamburger button + slide-in drawer for screens below `lg`, where the
 * fixed SideNavBar is hidden. Renders the same SideNavContent; below `md`
 * it also lists the top-bar links, which are hidden there.
 */

import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { TechnologyCategory } from "../types/api";
import { SideNavContent, type ActiveView } from "./SideNavBar";
import { NAV_LINKS } from "./navLinks";
import logoIcon from "../assets/icon_no_title.png";

interface MobileNavDrawerProps {
  activeCategory: TechnologyCategory;
  onCategoryChange: (next: TechnologyCategory) => void;
  activeView: ActiveView;
  onViewChange: (next: ActiveView) => void;
  onLoginClick: () => void;
}

export default function MobileNavDrawer(props: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        aria-label="Open menu"
        className="lg:hidden w-10 h-10 -ml-2 flex items-center justify-center rounded-full
                   text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
      >
        <span className="material-symbols-outlined">menu</span>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[300] bg-black/40 backdrop-blur-sm lg:hidden" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-0 top-0 z-[310] h-dvh w-72 max-w-[85vw] flex flex-col
                     bg-surface-container-low border-r border-outline-variant/15 shadow-xl
                     animate-slideInLeft lg:hidden"
        >
          <div className="flex items-center gap-2.5 h-14 px-4 border-b border-outline-variant/15 flex-shrink-0">
            <img src={logoIcon} alt="" aria-hidden="true" className="h-10 w-10 object-contain" />
            <DialogPrimitive.Title className="font-headline text-base font-bold tracking-tight text-on-surface flex-1">
              OPENTECH | DB
            </DialogPrimitive.Title>
            <DialogPrimitive.Close
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center rounded-full
                         text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </DialogPrimitive.Close>
          </div>

          <SideNavContent {...props} onNavigate={() => setOpen(false)} />

          {/* Top-bar links are hidden below md — surface them here */}
          <div className="md:hidden px-3 py-3 border-t border-outline-variant/10 flex-shrink-0">
            {NAV_LINKS.filter((l) => l.external).map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-2 py-2 rounded text-sm font-medium
                           text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-lg">{icon}</span>
                {label}
                <span className="material-symbols-outlined text-[11px] opacity-40 ml-auto">open_in_new</span>
              </a>
            ))}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
