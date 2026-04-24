import type { PauseTransaction } from "@/lib/mock-data";
import { ExternalLink } from "lucide-react";

type PauseLogProps = {
  transactions: PauseTransaction[];
};

export function PauseLog({ transactions }: PauseLogProps) {
  return (
    <section className="mt-6 rounded-[32px] border border-white/6 bg-[var(--surface)] px-6 py-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            Pause transaction strip
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em]">
            Confirmed and pending guard actions
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {transactions.map((transaction) => (
          <a
            key={transaction.id}
            href={`https://explorer.solana.com/tx/${transaction.signature}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/6 bg-[#0B0B12] px-4 py-3 transition-colors hover:border-white/12 hover:bg-[#10101a]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-green)]">
              {transaction.label}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              {transaction.signature}
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
          </a>
        ))}
      </div>
    </section>
  );
}
