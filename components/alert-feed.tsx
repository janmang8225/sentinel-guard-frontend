"use client";

import type { AlertItem, PauseState, Severity } from "@/lib/mock-data";
import { AlertTriangle, ShieldCheck, Siren, Waves } from "lucide-react";
import type { ReactNode } from "react";
import { startTransition, useEffect, useEffectEvent, useMemo, useState } from "react";

type AlertFeedProps = {
  initialAlerts: AlertItem[];
};

const severityStyles: Record<
  Severity,
  { badge: string; icon: ReactNode; border: string; surface: string }
> = {
  CRITICAL: {
    badge: "bg-[rgba(255,59,59,0.12)] text-[var(--danger)]",
    icon: <Siren className="h-4 w-4" />,
    border: "border-[rgba(255,59,59,0.18)]",
    surface: "bg-[rgba(255,59,59,0.04)]",
  },
  HIGH: {
    badge: "bg-[rgba(255,184,0,0.12)] text-[var(--warning)]",
    icon: <AlertTriangle className="h-4 w-4" />,
    border: "border-[rgba(255,184,0,0.14)]",
    surface: "bg-[rgba(255,184,0,0.04)]",
  },
  MEDIUM: {
    badge: "bg-[rgba(255,255,255,0.08)] text-[var(--text-primary)]",
    icon: <Waves className="h-4 w-4" />,
    border: "border-white/8",
    surface: "bg-[rgba(255,255,255,0.02)]",
  },
  LOW: {
    badge: "bg-[rgba(255,255,255,0.05)] text-[var(--text-secondary)]",
    icon: <ShieldCheck className="h-4 w-4" />,
    border: "border-white/6",
    surface: "bg-transparent",
  },
};

const protocolPool = [
  { id: "ALFA-77", name: "Alpha Routing" },
  { id: "BRDG-12", name: "Bridge Nexus" },
  { id: "VRTX-99", name: "Vertex Margin" },
  { id: "MTRX-01", name: "Matrix Vaults" },
  { id: "LQDX-04", name: "Liquidex Pools" },
];

const patterns = [
  "Flash Loan Drain",
  "TVL Velocity Divergence",
  "Bridge Liquidity Spike",
  "Cross-Vault Drain Route",
  "Oracle Shift Cascade",
];

export function AlertFeed({ initialAlerts }: AlertFeedProps) {
  const [alerts, setAlerts] = useState(initialAlerts);

  const scheduleNextAlert = useEffectEvent(() => {
    startTransition(() => {
      setAlerts((current) => {
        const nextAlert = createAlert(current[0]?.slot ?? 281448223, current.length);
        return [nextAlert, ...current.map((alert) => ({ ...alert, recent: false }))].slice(0, 50);
      });
    });
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      scheduleNextAlert();
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const pendingIds = alerts
      .filter((alert) => alert.pauseState === "PAUSE SUBMITTED")
      .slice(0, 2)
      .map((alert) => alert.id);

    if (!pendingIds.length) {
      return;
    }

    const timeout = window.setTimeout(() => {
      startTransition(() => {
        setAlerts((current) =>
          current.map((alert) =>
            pendingIds.includes(alert.id)
              ? { ...alert, pauseState: "CONFIRMED" as PauseState }
              : alert,
          ),
        );
      });
    }, 1800);

    return () => window.clearTimeout(timeout);
  }, [alerts]);

  const criticalAlerts = useMemo(
    () => alerts.filter((alert) => alert.severity === "CRITICAL" || alert.severity === "HIGH"),
    [alerts],
  );
  const compactAlerts = useMemo(
    () => alerts.filter((alert) => alert.severity === "MEDIUM" || alert.severity === "LOW"),
    [alerts],
  );

  return (
    <section className="panel-surface rounded-[32px] p-6">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            Main alert feed
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
            Autonomous exploit response
          </h2>
        </div>
        <div id="architecture" className="rounded-2xl border border-white/6 bg-[#0B0B12] px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
            Defense path
          </p>
          <p className="mt-1 text-sm text-[var(--text-primary)]">
            Detect → score → pause → confirm
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          {criticalAlerts.slice(0, 10).map((alert) => (
            <CriticalAlertCard key={alert.id} alert={alert} />
          ))}
        </div>

        <div className="rounded-[28px] border border-white/6 bg-[#0B0B12] p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              Low-priority stream
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              {alerts.length}/50
            </p>
          </div>

          <div className="space-y-2">
            {compactAlerts.slice(0, 18).map((alert) => (
              <CompactAlertRow key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CriticalAlertCard({ alert }: { alert: AlertItem }) {
  const style = severityStyles[alert.severity];

  return (
    <article
      className={`alert-enter rounded-[28px] border p-5 ${style.border} ${style.surface}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${style.badge}`}
          >
            {style.icon}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${style.badge}`}
              >
                {alert.severity}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                {alert.protocolId}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
              {alert.pattern}
            </h3>
          </div>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
          {alert.timestamp}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-[1.1fr_0.9fr_1fr] gap-3">
        <Metric label="Protocol" value={alert.protocolName} />
        <Metric label="Amount At Risk" value={alert.amountAtRisk} />
        <Metric label="Source" value={alert.source} />
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/6 bg-[#0E0E17] px-4 py-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            Transaction state
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            pause submitted → {alert.pauseState.toLowerCase()}
          </p>
        </div>
        <div className="signal-glow rounded-full border border-[rgba(0,255,148,0.18)] bg-[rgba(0,255,148,0.08)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
          {alert.signature}
        </div>
      </div>
    </article>
  );
}

function CompactAlertRow({ alert }: { alert: AlertItem }) {
  const style = severityStyles[alert.severity];

  return (
    <div
      className={`alert-enter flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 ${style.border} ${style.surface}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)]">{alert.pattern}</p>
        <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          {alert.protocolId} • slot {alert.slot}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${style.badge}`}
        >
          {alert.severity}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
          {alert.pauseState}
        </span>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/6 bg-[#0E0E17] px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">{value}</p>
    </div>
  );
}

function createAlert(latestSlot: number, index: number): AlertItem {
  const protocol = protocolPool[index % protocolPool.length];
  const severityCycle: Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
  const severity = severityCycle[index % severityCycle.length];
  const amountBase = [7.8, 4.6, 1.2, 0.38][index % 4];

  return {
    id: `alert-live-${latestSlot + index + 1}`,
    protocolId: protocol.id,
    protocolName: protocol.name,
    severity,
    pattern: patterns[index % patterns.length],
    amountAtRisk: amountBase >= 1 ? `$${amountBase.toFixed(1)}M` : `$${Math.round(amountBase * 1000)}K`,
    slot: latestSlot + 1,
    signature: `${(latestSlot + index).toString(36)}...${(latestSlot + index + 91).toString(36)}`,
    pauseState: "PAUSE SUBMITTED",
    source: `Watcher-${String((index % 12) + 1).padStart(2, "0")}`,
    timestamp: "now",
    recent: true,
  };
}
