"use client";

import { useState, useRef, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import type { Human } from "@/lib/types";
import { REGIONS } from "@/lib/regions";

type ProfileData = Omit<Human, "id" | "email" | "avatarUrl" | "createdAt" | "updatedAt">;

export default function ProfileForm({ user }: { user: User }) {
  const [skillInput, setSkillInput] = useState("");
  const [socialInput, setSocialInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [customAvatar, setCustomAvatar] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<ProfileData>({
    name: user.user_metadata?.full_name || "",
    headline: "",
    gender: "",
    bio: "",
    location: "",
    isAvailable: true,
    isEmailPublic: false,
    skills: [],
    socialUrls: [],
    rate: 50000,
  });

  const avatarUrl = user.user_metadata?.avatar_url;
  const email = user.email || "";

  const update = (field: keyof ProfileData, value: string | boolean | number) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill || profile.skills.length >= 20 || profile.skills.includes(skill))
      return;
    setProfile((prev) => ({ ...prev, skills: [...prev.skills, skill] }));
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const addSocialUrl = () => {
    const url = socialInput.trim();
    if (!url || profile.socialUrls.length >= 5 || profile.socialUrls.includes(url))
      return;
    setProfile((prev) => ({ ...prev, socialUrls: [...prev.socialUrls, url] }));
    setSocialInput("");
  };

  const removeSocialUrl = (url: string) => {
    setProfile((prev) => ({
      ...prev,
      socialUrls: prev.socialUrls.filter((u) => u !== url),
    }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("파일 크기는 5MB 이하만 가능합니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) {
        setCustomAvatar(ev.target.result as string);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from("humans").upsert({
        id: user.id,
        email,
        ...profile,
        avatarUrl: customAvatar || avatarUrl || "",
        updatedAt: new Date().toISOString(),
      });
      if (error) throw error;
      alert("저장되었습니다!");
    } catch {
      alert("저장에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setSaving(false);
    }
  };

  // 체크리스트
  const checks = [
    { done: !!profile.name, label: "이름 추가하기" },
    { done: !!profile.location, label: "지역 설정하기" },
    { done: profile.skills.length > 0, label: "스킬 1개 이상 추가하기" },
    // TODO: 결제 기능 오픈 시 주석 해제
    // { done: false, label: "결제 수단 연결하기" },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* 프로필 완성하기 */}
      <div className="mb-6 rounded-xl border border-primary/30 bg-primary-light p-5">
        <h3 className="mb-1 font-mono text-sm font-bold text-primary">
          프로필을 완성하세요
        </h3>
        <p className="mb-3 text-xs text-foreground-muted">
          아래 항목을 완료하면 예약을 받을 수 있습니다:
        </p>
        <ul className="space-y-1.5">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2 text-sm">
              {c.done ? (
                <span className="text-green-500">✓</span>
              ) : (
                <span className="inline-block h-3 w-3 rounded-full border border-foreground-muted" />
              )}
              <span
                className={
                  c.done
                    ? "text-foreground-muted line-through"
                    : "text-foreground"
                }
              >
                {c.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* TODO: 인증 기능 오픈 시 주석 해제
      <div className="mb-6 flex items-center justify-between rounded-xl border border-primary/30 bg-primary-light p-5">
        <div className="flex items-center gap-3">
          <span className="text-xl">🔵</span>
          <div>
            <p className="font-mono text-sm font-bold text-primary">
              인증 받기
            </p>
            <p className="text-xs text-foreground-muted">
              인증 마크 + 우선 노출 월 $9.99
            </p>
          </div>
        </div>
        <button className="rounded-lg border border-card-border bg-card-bg px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-primary cursor-pointer">
          인증하기 →
        </button>
      </div>
      */}

      {/* 통계 */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        {[
          { value: "1", label: "프로필 조회" },
          { value: "0", label: "AI 요청" },
          { value: "—", label: "평점" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-card-border bg-card-bg p-4 text-center"
          >
            <p className="font-mono text-2xl font-bold text-primary">
              {stat.value}
            </p>
            <p className="mt-1 font-mono text-xs text-foreground-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* 프로필 타이틀 + 저장 */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-mono text-xl font-bold">프로필</h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-lg bg-primary px-5 py-2 font-mono text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-50 cursor-pointer"
        >
          {saving ? "저장 중..." : "저장"}
        </button>
      </div>

      <div className="space-y-6">
        {/* 아바타 + 기본 정보 */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-card-border bg-card-bg">
              {customAvatar || avatarUrl ? (
                <img
                  src={customAvatar || avatarUrl}
                  alt="아바타"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="font-mono text-xl text-foreground-muted">
                  {profile.name?.[0] || "?"}
                </span>
              )}
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 rounded-full bg-card-border px-1.5 py-0.5 text-[10px] text-foreground-muted cursor-pointer hover:bg-primary hover:text-white transition-colors"
            >
              변경
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>
          <div>
            <p className="font-mono text-base font-semibold">
              {profile.name || "이름 없음"}
            </p>
            <p className="text-xs text-foreground-muted">{email}</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-green-500">
              {profile.isAvailable ? "활성" : "비활성"}
            </p>
          </div>
        </div>

        {/* 성별 안내 */}
        {!profile.gender && (
          <div className="flex items-center justify-between rounded-lg bg-primary/10 px-4 py-3">
            <p className="font-mono text-xs text-primary">
              성별을 추가하면 의뢰인이 더 쉽게 찾을 수 있습니다
            </p>
            <a
              href="#gender"
              className="font-mono text-xs font-bold text-foreground-muted"
            >
              설정하기 ↓
            </a>
          </div>
        )}

        {/* 이름 / 한줄소개 / 성별 */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="이름"
            value={profile.name}
            onChange={(v) => update("name", v)}
            placeholder="이름 입력"
          />
          <Field
            label="한줄소개"
            value={profile.headline}
            onChange={(v) => update("headline", v)}
            placeholder="어떤 일을 하나요"
          />
          <div id="gender">
            <label className="mb-1.5 block font-mono text-xs text-foreground-muted">
              성별
            </label>
            <select
              value={profile.gender}
              onChange={(e) => update("gender", e.target.value)}
              className="w-full rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
            >
              <option value="">선택 ...</option>
              <option value="male">남성</option>
              <option value="female">여성</option>
              <option value="other">기타</option>
              <option value="prefer_not">비공개</option>
            </select>
          </div>
        </div>

        {/* 자기소개 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="font-mono text-xs text-foreground-muted">
              자기소개
            </label>
            <span className="font-mono text-xs text-foreground-muted">
              {profile.bio.length}/2000
            </span>
          </div>
          <textarea
            value={profile.bio}
            onChange={(e) => {
              if (e.target.value.length <= 2000) update("bio", e.target.value);
            }}
            rows={4}
            className="w-full resize-none rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
          {/* TODO: 인증 기능 오픈 시 주석 해제
          <p className="mt-1 text-xs text-foreground-muted">
            <span className="cursor-pointer text-primary">인증</span>하면
            4,000자까지 작성 가능
          </p>
          */}
        </div>

        {/* TODO: 결제 기능 오픈 시 주석 해제
        <div>
          <label className="mb-1.5 block font-mono text-xs text-foreground-muted">
            결제 수단
          </label>
          <div className="rounded-xl border border-card-border bg-card-bg p-5">
            <div className="mb-1 flex items-center gap-2">
              <p className="font-mono text-sm font-semibold">
                Stripe Connect
              </p>
              <span
                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-foreground-muted text-[10px] text-background cursor-help"
                title="Stripe를 통해 바운티 완료 시 대금을 수령합니다"
              >
                ?
              </span>
            </div>
            <p className="mb-5 text-xs text-foreground-muted">
              완료된 바운티의 대금을 수령합니다
            </p>
            <div className="flex flex-col items-center rounded-lg border-2 border-dashed border-card-border py-10">
              <p className="font-mono text-sm font-semibold text-foreground">
                작업 대금을 받으세요
              </p>
              <p className="mt-2 max-w-xs text-center text-xs text-foreground-muted">
                Stripe를 통해 은행 계좌 또는 체크카드를 연결하면
                <br />
                바운티 완료 시 대금을 수령할 수 있습니다.
                <br />약 5분 소요됩니다.
              </p>
              <button className="mt-4 rounded-lg bg-primary px-6 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-primary-hover cursor-pointer">
                연결 시작
              </button>
            </div>
          </div>
        </div>
        */}

        {/* 지역 */}
        <LocationInput
          value={profile.location}
          onChange={(v) => update("location", v)}
        />

        {/* 활성 상태 토글 */}
        <Toggle
          label="활성 상태"
          description="예약을 받을 수 있나요?"
          checked={profile.isAvailable}
          onChange={(v) => update("isAvailable", v)}
        />

        {/* 이메일 공개 토글 */}
        <div>
          <Toggle
            label="이메일 공개"
            description="프로필에 이메일을 표시할까요?"
            checked={profile.isEmailPublic}
            onChange={(v) => update("isEmailPublic", v)}
          />
          {profile.isEmailPublic && (
            <p className="mt-2 rounded-lg bg-primary/10 px-4 py-2 font-mono text-xs text-primary">
              이메일을 공개하면 AI 에이전트로부터 작업 요청 메일을 수신하는 데 동의하게 됩니다.
            </p>
          )}
        </div>

        {/* 스킬 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="font-mono text-xs text-foreground-muted">
              스킬
            </label>
            <span className="font-mono text-xs text-foreground-muted">
              {profile.skills.length}/20개
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="스킬을 입력하고 엔터를 누르세요"
              className="flex-1 rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
            />
            <button
              onClick={addSkill}
              className="rounded-lg border border-card-border bg-card-bg px-4 py-2.5 font-mono text-sm text-foreground-muted transition-colors hover:border-primary hover:text-primary cursor-pointer"
            >
              추가
            </button>
          </div>
          {profile.skills.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 rounded-lg border border-card-border bg-card-bg px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="text-foreground-muted hover:text-red-400 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-foreground-muted">
              아직 추가된 스킬이 없습니다
            </p>
          )}
          {/* TODO: 인증 기능 오픈 시 주석 해제
          <p className="mt-1 text-xs text-foreground-muted">
            <span className="cursor-pointer text-primary">인증</span>하면
            50개까지 추가 가능
          </p>
          */}
        </div>

        {/* 소셜 링크 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="font-mono text-xs text-foreground-muted">
              소셜 링크
            </label>
            <span className="font-mono text-xs text-foreground-muted">
              {profile.socialUrls.length}/5개
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={socialInput}
              onChange={(e) => setSocialInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSocialUrl();
                }
              }}
              placeholder="https://twitter.com/username"
              className="flex-1 rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
            />
            <button
              onClick={addSocialUrl}
              disabled={profile.socialUrls.length >= 5}
              className="rounded-lg border border-card-border bg-card-bg px-4 py-2.5 font-mono text-sm text-foreground-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-50 cursor-pointer"
            >
              추가
            </button>
          </div>
          {profile.socialUrls.length > 0 ? (
            <div className="mt-3 flex flex-col gap-2">
              {profile.socialUrls.map((url) => (
                <div
                  key={url}
                  className="flex items-center justify-between rounded-lg border border-card-border bg-card-bg px-3 py-2"
                >
                  <span className="truncate font-mono text-xs text-foreground">
                    {url}
                  </span>
                  <button
                    onClick={() => removeSocialUrl(url)}
                    className="ml-2 shrink-0 text-foreground-muted hover:text-red-400 cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-foreground-muted">
              아직 추가된 링크가 없습니다
            </p>
          )}
        </div>

        {/* 시급 */}
        <Field
          label="시급 (원)"
          value={String(profile.rate)}
          onChange={(v) => update("rate", Number(v) || 0)}
          placeholder="50000"
        />
      </div>

      {/* 위험 구역 */}
      <div className="mt-10 rounded-xl border border-red-500/30 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-foreground-muted">
              프로필과 모든 관련 데이터를 영구적으로 삭제합니다
            </p>
          </div>
          <button
            onClick={() => {
              if (
                confirm(
                  "정말로 프로필을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
                )
              ) {
                supabase
                  .from("humans")
                  .delete()
                  .eq("id", user.id)
                  .then(() => {
                    alert("프로필이 삭제되었습니다.");
                    window.location.href = "/";
                  });
              }
            }}
            className="rounded-lg border border-red-500/50 px-4 py-2 font-mono text-sm text-red-500 transition-colors hover:bg-red-500/10 cursor-pointer"
          >
            프로필 삭제
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── 서브 컴포넌트 ─── */

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-xs text-foreground-muted">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
      />
    </div>
  );
}


function LocationInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [highlight, setHighlight] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  const filtered =
    query.length > 0
      ? REGIONS.filter((r) => r.includes(query)).slice(0, 8)
      : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // sync external value
  useEffect(() => {
    setQuery(value);
  }, [value]);

  return (
    <div ref={ref} className="relative">
      <label className="mb-1.5 block font-mono text-xs text-foreground-muted">
        지역
      </label>
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlight(-1);
          setOpen(true);
          if (e.target.value === "") onChange("");
        }}
        onFocus={() => query.length > 0 && setOpen(true)}
        onKeyDown={(e) => {
          if (!open || filtered.length === 0) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlight((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlight((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
          } else if (e.key === "Enter" && highlight >= 0) {
            e.preventDefault();
            onChange(filtered[highlight]);
            setQuery(filtered[highlight]);
            setOpen(false);
            setHighlight(-1);
          } else if (e.key === "Escape") {
            setOpen(false);
            setHighlight(-1);
          }
        }}
        placeholder="서울특별시 마포구"
        className="w-full rounded-lg border border-card-border bg-card-bg px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary"
      />
      {open && filtered.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border border-card-border bg-card-bg shadow-lg">
          {filtered.map((r, i) => (
            <li key={r}>
              <button
                type="button"
                onClick={() => {
                  onChange(r);
                  setQuery(r);
                  setOpen(false);
                  setHighlight(-1);
                }}
                className={`w-full cursor-pointer px-3 py-2 text-left font-mono text-sm transition-colors ${
                  i === highlight
                    ? "bg-primary-light text-primary"
                    : "text-foreground hover:bg-primary-light hover:text-primary"
                }`}
              >
                {r}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-card-border bg-card-bg px-5 py-4">
      <div>
        <p className="font-mono text-sm font-semibold">{label}</p>
        <p className="text-xs text-foreground-muted">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 rounded-full transition-colors cursor-pointer ${
          checked ? "bg-green-500" : "bg-card-border"
        }`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            checked ? "left-[calc(100%-1.625rem)]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}
