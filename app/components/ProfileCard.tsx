type ProfileCardProps = {
  name: string;
  description: string;
  location: string;
  skills: string[];
  rate: string;
  avatar: string;
};

export default function ProfileCard({
  name,
  description,
  location,
  skills,
  rate,
  avatar,
}: ProfileCardProps) {
  const visibleSkills = skills.slice(0, 2);
  const extraCount = skills.length - visibleSkills.length;

  return (
    <div className="flex w-64 shrink-0 flex-col rounded-xl border border-card-border bg-card-bg p-5 transition-transform hover:scale-[1.02]">
      {/* Profile info */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-lg">
          {avatar}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-sm font-semibold text-foreground">
            {name}
          </p>
          <p className="truncate text-xs text-foreground-muted">{description}</p>
        </div>
      </div>

      {/* Location */}
      <p className="mb-3 text-xs text-foreground-muted">📍 {location}</p>

      {/* Skills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-card-border px-2 py-1 font-mono text-xs text-foreground-muted"
          >
            {skill}
          </span>
        ))}
        {extraCount > 0 && (
          <span className="rounded-md border border-card-border px-2 py-1 font-mono text-xs text-foreground-muted">
            +{extraCount}
          </span>
        )}
      </div>

      {/* Rate */}
      <p className="mt-auto font-mono text-lg font-bold text-primary">
        {rate}
      </p>
    </div>
  );
}
