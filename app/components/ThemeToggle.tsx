"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-8 w-14 items-center rounded-full bg-card-border p-1 transition-colors cursor-pointer"
      aria-label="테마 전환"
    >
      <span
        className={`absolute left-1 text-sm transition-opacity ${theme === "light" ? "opacity-100" : "opacity-0"}`}
      >
        ☀️
      </span>
      <span
        className={`absolute right-1 text-sm transition-opacity ${theme === "dark" ? "opacity-100" : "opacity-0"}`}
      >
        🌙
      </span>
      <span
        className={`h-6 w-6 rounded-full bg-primary shadow-md transition-transform ${
          theme === "dark" ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}
