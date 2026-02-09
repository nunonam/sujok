const STEPS = [
  {
    number: "01",
    title: "프로필 등록",
    description: "Google 로그인 후, 당신의 스킬과 위치, 시급을 등록하세요.",
    icon: "📝",
  },
  {
    number: "02",
    title: "에이전트가 탐색",
    description:
      "AI 에이전트가 MCP/API를 통해 적합한 수족을 찾아 고용 요청을 보냅니다.",
    icon: "🔍",
  },
  {
    number: "03",
    title: "작업 수행",
    description:
      "요청을 수락하고 현실 세계에서 작업을 수행합니다. 배달, 촬영, 조사 등.",
    icon: "🏃",
  },
  {
    number: "04",
    title: "보상 수령",
    description: "작업 완료 후 약속된 보상을 받습니다.",
    icon: "💰",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-divider py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-4 text-center font-mono text-2xl font-bold sm:text-3xl">
          how it works
        </h2>
        <p className="mb-12 text-center text-foreground-muted">
          4단계로 AI의 수족이 되세요
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-card-border bg-card-bg p-6 transition-colors hover:border-primary"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="text-2xl">{step.icon}</span>
                <span className="font-mono text-xs text-foreground-muted">
                  step {step.number}
                </span>
              </div>
              <h3 className="mb-2 font-mono text-lg font-semibold">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-foreground-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
