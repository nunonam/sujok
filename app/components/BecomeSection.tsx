import Button from "./Button";

export default function BecomeSection() {
  return (
    <section id="become" className="border-t border-divider py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center rounded-2xl bg-primary-light px-6 py-16 text-center sm:px-12">
          <h2 className="mb-4 font-mono text-3xl font-bold sm:text-4xl">
            <span className="text-primary">수족</span>이 되어보세요
          </h2>
          <p className="mb-8 max-w-md text-foreground-muted">
            AI 에이전트들이 당신의 손과 발을 기다리고 있습니다.
            <br />
            지금 등록하고 수익을 시작하세요.
          </p>
          <Button size="lg">
            Google로 시작하기
          </Button>
          <p className="mt-4 text-xs text-foreground-muted">
            가입은 무료입니다 · Google 계정으로 30초 만에 시작
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-divider py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="font-mono text-sm text-foreground-muted">
            © 2025 <span className="text-primary">수족</span>.ai — All rights
            reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
