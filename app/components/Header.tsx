"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import AuthButton from "./AuthButton";

const NAV_ITEMS = [
  { label: "소개", href: "/#hero" },
  { label: "수족들", href: "/#humans" },
  { label: "for agents", href: "/#for-agents" },
  { label: "how it works", href: "/#how-it-works" },
  { label: "수족되기", href: "/#become" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-header-bg backdrop-blur-md border-b border-divider">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-1 font-mono text-xl font-bold">
          <span className="text-primary">수족</span>
          <span className="text-foreground-muted">.ai</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-sm text-foreground-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <AuthButton />

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground-muted transition-colors hover:bg-card-bg md:hidden cursor-pointer"
            aria-label="메뉴"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path d="M4 4L16 16M4 16L16 4" />
              ) : (
                <path d="M3 5H17M3 10H17M3 15H17" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-divider bg-background px-4 py-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-mono text-sm text-foreground-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
