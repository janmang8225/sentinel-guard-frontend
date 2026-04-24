type DashboardHeaderProps = {
  stats: {
    slot: string;
    tvl: string;
    watcherPubkey: string;
  };
};

const metrics = [
  { label: "Live Slot", key: "slot" },
  { label: "Aggregate TVL", key: "tvl" },
  { label: "Watcher Pubkey", key: "watcherPubkey" },
] as const;

export function DashboardHeader({ stats }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-40 mb-6 border-b border-white/6 bg-[rgba(10,10,15,0.92)] backdrop-blur-sm">
      <div className="flex h-20 items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="flex h-11 items-center gap-3 rounded-full border border-white/8 bg-[var(--surface)] px-4">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(0,255,148,0.2)] bg-[rgba(0,255,148,0.08)] font-mono text-[11px] font-semibold uppercase text-[var(--accent-green)]">
              SG
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-secondary)]">
                SentinelGuard
              </p>
              <p className="text-sm font-medium tracking-[0.02em] text-[var(--text-primary)]">
                Autonomous Defense Mesh
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-white/8 bg-[var(--surface)] px-4 py-2">
            <span className="pulse-live h-2.5 w-2.5 rounded-full bg-[var(--accent-green)]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent-green)]">
              LIVE
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {metrics.map((metric) => (
            <div
              key={metric.key}
              className="min-w-[180px] rounded-2xl border border-white/6 bg-[var(--surface)] px-4 py-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
                {metric.label}
              </p>
              <p className="mt-1 text-sm font-medium tracking-[0.01em] text-[var(--text-primary)]">
                {stats[metric.key]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
