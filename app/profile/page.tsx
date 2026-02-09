"use client";

import { useSession } from "../components/SessionProvider";
import ProfileForm from "../components/ProfileForm";

export default function ProfilePage() {
  const { user, loading, signInWithGoogle } = useSession();

  if (loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4">
        <p className="font-mono text-foreground-muted">
          로그인이 필요합니다
        </p>
        <button
          onClick={signInWithGoogle}
          className="rounded-lg bg-primary px-6 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-primary-hover cursor-pointer"
        >
          Google로 로그인
        </button>
      </div>
    );
  }

  return <ProfileForm user={user} />;
}
