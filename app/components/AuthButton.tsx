"use client";

import { useState, useRef, useEffect } from "react";
import { useSession } from "./SessionProvider";

export default function AuthButton() {
  const { user, loading, signInWithGoogle, signOut } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (loading) {
    return (
      <div className="h-9 w-20 animate-pulse rounded-lg bg-card-border" />
    );
  }

  if (!user) {
    return (
      <button
        onClick={signInWithGoogle}
        className="rounded-lg bg-primary px-4 py-2 font-mono text-sm font-medium text-white transition-colors hover:bg-primary-hover cursor-pointer"
      >
        로그인
      </button>
    );
  }

  const avatarUrl = user.user_metadata?.avatar_url;
  const name = user.user_metadata?.full_name || user.email;
  const email = user.email;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-primary transition-colors cursor-pointer"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name || "avatar"}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="font-mono text-sm font-bold text-primary">
            {name?.[0] || "?"}
          </span>
        )}
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 top-12 w-56 rounded-xl border border-card-border bg-card-bg p-2 shadow-lg">
          <div className="border-b border-divider px-3 py-2">
            <p className="truncate font-mono text-sm font-semibold text-foreground">
              {name}
            </p>
            <p className="truncate text-xs text-foreground-muted">{email}</p>
          </div>
          <a
            href="/profile"
            onClick={() => setDropdownOpen(false)}
            className="mt-1 block w-full rounded-lg px-3 py-2 text-left font-mono text-sm text-foreground-muted transition-colors hover:bg-primary-light hover:text-primary"
          >
            프로필
          </a>
          <button
            onClick={() => {
              signOut();
              setDropdownOpen(false);
            }}
            className="w-full rounded-lg px-3 py-2 text-left font-mono text-sm text-foreground-muted transition-colors hover:bg-primary-light hover:text-primary cursor-pointer"
          >
            로그아웃
          </button>
        </div>
      )}
    </div>
  );
}
