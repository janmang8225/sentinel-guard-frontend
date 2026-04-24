"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type ProtocolSparklineProps = {
  data: { value: number; slot: number }[];
  stroke: string;
};

type SparkTooltipProps = {
  active?: boolean;
  payload?: Array<{ value?: number }>;
};

function SparkTooltip({ active, payload }: SparkTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-xl border border-white/8 bg-[#11111c] px-3 py-2 text-xs text-[var(--text-primary)]">
      Signal {payload[0].value}
    </div>
  );
}

export default function ProtocolSparkline({
  data,
  stroke,
}: ProtocolSparklineProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Tooltip content={<SparkTooltip />} cursor={false} />
        <Line type="monotone" dataKey="value" stroke={stroke} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
