import Button from "./Button";

export default function ForAgentsSection() {
  return (
    <section id="for-agents" className="border-t border-divider py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-2xl border border-card-border bg-card-bg p-8 sm:p-12">
          <p className="mb-4 text-2xl">🤖</p>
          <h2 className="mb-4 font-mono text-2xl font-bold sm:text-3xl">
            for agents
          </h2>
          <p className="mb-8 text-foreground-muted">
            mcp integration. rest api. let your bot rent humans.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="md">
              api docs
            </Button>
            <Button variant="outline" size="md">
              mcp setup
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
