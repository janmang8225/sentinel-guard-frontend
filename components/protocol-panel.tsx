"use client";

import type { Protocol, ProtocolStatus } from "@/lib/mock-data";
import dynamic from "next/dynamic";

const statusStyles: Record<
  ProtocolStatus,
  { tone: string; border: string; badge: string; spark: string }
> = {
  LIVE: {
    tone: "text-[var(--accent-green)]",
    border: "border-l-[var(--accent-green)]",
    badge: "bg-[rgba(0,255,148,0.08)] text-[var(--accent-green)]",
    spark: "#00FF94",
  },
  "AT RISK": {
    tone: "text-[var(--warning)]",
    border: "border-l-[var(--warning)]",
    badge: "bg-[rgba(255,184,0,0.08)] text-[var(--warning)]",
    spark: "#FFB800",
  },
  PAUSED: {
    tone: "text-[var(--danger)]",
    border: "border-l-[var(--danger)]",
    badge: "bg-[rgba(255,59,59,0.08)] text-[var(--danger)]",
    spark: "#FF3B3B",
  },
};

type ProtocolPanelProps = {
  protocols: Protocol[];
};

const ProtocolSparkline = dynamic(() => import("@/components/protocol-sparkline"), {
  ssr: false,
});

export function ProtocolPanel({ protocols }: ProtocolPanelProps) {
  return (
    <aside className="space-y-4">
      <div className="panel-surface rounded-[28px] p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
          Protocol perimeter
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em]">
          Active coverage
        </h2>
      </div>

      {protocols.map((protocol) => {
        const style = statusStyles[protocol.status];

        return (
          <article
            key={protocol.id}
            className={`panel-surface rounded-[28px] border-l-2 p-5 ${style.border}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{protocol.name}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                  {protocol.programId}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${style.badge}`}
              >
                {protocol.status}
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                  TVL
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.04em]">
                  {protocol.tvl}
                </p>
              </div>
              <div className={`font-mono text-[11px] uppercase tracking-[0.24em] ${style.tone}`}>
                {protocol.id}
              </div>
            </div>

            <div className="mt-5 h-20 rounded-2xl border border-white/6 bg-[#0B0B12] px-2 py-1">
              <ProtocolSparkline data={protocol.sparkline} stroke={style.spark} />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <RuleBlock label="FlashLoanDrain" value={protocol.ruleCounts.flashLoanDrain} />
              <RuleBlock label="TVLVelocity" value={protocol.ruleCounts.tvlVelocity} />
              <RuleBlock label="BridgeSpike" value={protocol.ruleCounts.bridgeSpike} />
            </div>
          </article>
        );
      })}
    </aside>
  );
}

function RuleBlock({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/6 bg-[#0B0B12] p-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
        {value}
      </p>
    </div>
  );
}
