"use client";

import type { TopNavbarProps } from "@/types";
import { useState } from "react";
import NavTab from "@/components/layout/NavTab";
import SearchBar from "@/components/ui/SearchBar";
import IconButton from "@/components/ui/IconButton";

export default function TopNavbar({
  logo,
  navItems,
  activeTab,
  searchPlaceholder = "Search resources...",
  searchShortcut = "⌘K",
  actions,
}: TopNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b border-neutral-800 bg-surface-app px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">{logo}</div>
        <button
          type="button"
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavTab
              key={item.href}
              label={item.label}
              href={item.href}
              isActive={item.href === activeTab}
            />
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <SearchBar placeholder={searchPlaceholder} shortcutKey={searchShortcut} />
        <div className="hidden sm:flex items-center gap-2">{actions}</div>
        <div className="flex sm:hidden items-center gap-1">
          {Array.isArray(actions) && actions.slice(0, 2)}
        </div>
      </div>

      {/* {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 border-b border-neutral-800 bg-surface-app lg:hidden">
          <nav className="flex flex-col p-4 gap-1">
            {navItems.map((item) => (
              <NavTab
                key={item.href}
                label={item.label}
                href={item.href}
                isActive={item.href === activeTab}
              />
            ))}
          </nav>
        </div>
      )} */}
    </header>
  );
}
