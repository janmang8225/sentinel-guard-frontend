"use client";

/*
  ╔═══════════════════════════════════════════════════════════════════╗
  ║  SentinelGuard — Autonomous Solana Defense Infrastructure         ║
  ║  Premium Landing Page + Live Defense Dashboard Hybrid             ║
  ║                                                                   ║
  ║  Dependencies (npm install):                                      ║
  ║    gsap  recharts  lucide-react  tailwindcss                      ║
  ╚═══════════════════════════════════════════════════════════════════╝
*/

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Shield,
  Zap,
  Activity,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Lock,
  Eye,
  Pause,
  Terminal,
  Cpu,
  Network,
  Database,
  Radio,
  GitBranch,
  Layers,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  AlertCircle,
  Hexagon,
  BarChart2,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────────────────────────────────────

/** Adjust to actual frame count in /public/hero-sequence/ */
const TOTAL_FRAMES = 192;

/** Build a zero-padded frame path */
const FRAME_PATH = (i: number): string =>
  `/hero-sequence/4_png_zip/ezgif-frame-${String(i + 1).padStart(3, "0")}.png`;

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const PROTOCOLS = [
  { name: "Orca Whirlpools",    tvl: "$847M",  status: "PROTECTED",  uptime: "99.99%", alerts: 0, chain: "SOL" },
  { name: "Marinade Finance",   tvl: "$312M",  status: "PROTECTED",  uptime: "100%",   alerts: 0, chain: "SOL" },
  { name: "Jupiter Aggregator", tvl: "$1.24B", status: "MONITORING", uptime: "99.97%", alerts: 1, chain: "SOL" },
  { name: "Drift Protocol",     tvl: "$89M",   status: "PROTECTED",  uptime: "100%",   alerts: 0, chain: "SOL" },
  { name: "Kamino Finance",     tvl: "$234M",  status: "ALERT",      uptime: "99.81%", alerts: 3, chain: "SOL" },
  { name: "Jito Restaking",     tvl: "$2.14B", status: "PROTECTED",  uptime: "100%",   alerts: 0, chain: "SOL" },
];

const LIVE_ALERTS = [
  { id: "A-4471", time: "00:00:02", severity: "HIGH",  protocol: "Kamino Finance",     type: "Flash Loan Vector",     status: "PAUSED",     txId: "3xK7m...9pQR" },
  { id: "A-4470", time: "00:01:14", severity: "MED",   protocol: "Jupiter Aggregator", type: "Oracle Deviation +4.8%", status: "MONITORING", txId: "8nR2k...4wXY" },
  { id: "A-4469", time: "00:03:47", severity: "LOW",   protocol: "Orca Whirlpools",   type: "Volume Spike 12σ",       status: "CLEARED",    txId: "1mB9j...7vLM" },
  { id: "A-4468", time: "00:07:23", severity: "HIGH",  protocol: "Drift Protocol",     type: "Liquidation Cascade",   status: "CLEARED",    txId: "5xP4n...2hKL" },
  { id: "A-4467", time: "00:12:05", severity: "CRIT",  protocol: "Marinade Finance",   type: "Bridge Exploit Attempt", status: "CLEARED",    txId: "9yQ6r...8fJK" },
];

const RULE_FIRES = [
  { rule: "FL_DRAIN_V3",     label: "Flash Loan Drain",    count: 47,  delta: "+12", hot: true  },
  { rule: "ORCL_MANIP_V2",  label: "Oracle Manipulation", count: 23,  delta: "+4",  hot: false },
  { rule: "BRIDGE_SPIKE_V1",label: "Bridge Spike",         count: 9,   delta: "+1",  hot: false },
  { rule: "TVL_VEL_V4",     label: "TVL Velocity",         count: 118, delta: "+31", hot: true  },
  { rule: "REENTRY_GUARD",  label: "Reentrancy Guard",     count: 6,   delta: "0",   hot: false },
  { rule: "DRAIN_RATE_V2",  label: "Drain Rate Limit",     count: 34,  delta: "+8",  hot: false },
];

const DETECTION_DATA = Array.from({ length: 24 }, (_, i) => ({
  t: `${String(i).padStart(2, "0")}:00`,
  d: Math.floor(Math.sin(i / 4) * 15 + 25 + Math.random() * 10),
  p: Math.floor(Math.random() * 5 + (i === 8 || i === 20 ? 4 : 0)),
  v: Math.floor(Math.random() * 200 + 300),
}));

const LATENCY_DATA = Array.from({ length: 60 }, (_, i) => ({
  i,
  ms: Math.floor(180 + Math.sin(i / 5) * 80 + Math.random() * 40),
}));

const THREAT_SCENARIOS = [
  {
    id: "01",
    title: "Flash Loan Drain",
    description:
      "Multi-hop flash loan across protocols designed to drain liquidity pools via reentrancy vectors and sandwich mechanics across AMMs.",
    metric: "~$4.2M avg loss",
    detection: "< 180ms",
    rule: "FL_DRAIN_V3",
    severity: "CRITICAL",
    vectors: ["Reentrancy", "Sandwich", "AMM Drain"],
    incidents: 47,
  },
  {
    id: "02",
    title: "Oracle Manipulation",
    description:
      "Price oracle deviation attacks triggering artificial liquidations and protocol insolvency through sustained TWAP skew.",
    metric: "~$1.8M avg loss",
    detection: "< 220ms",
    rule: "ORCL_MANIP_V2",
    severity: "HIGH",
    vectors: ["TWAP Skew", "Liquidation", "Insolvency"],
    incidents: 23,
  },
  {
    id: "03",
    title: "Bridge Spike",
    description:
      "Anomalous cross-chain bridge activity signaling coordinated large-scale withdrawal before exploit execution on source chain.",
    metric: "~$12M avg loss",
    detection: "< 340ms",
    rule: "BRIDGE_SPIKE_V1",
    severity: "CRITICAL",
    vectors: ["Cross-chain", "Withdrawal", "Coordination"],
    incidents: 9,
  },
  {
    id: "04",
    title: "TVL Velocity Anomaly",
    description:
      "Abnormal TVL drainage velocity indicating protocol-level exploit in early execution stage, detectable before full drain completes.",
    metric: "~$3.1M avg loss",
    detection: "< 280ms",
    rule: "TVL_VEL_V4",
    severity: "HIGH",
    vectors: ["TVL Drain", "Velocity", "Early Stage"],
    incidents: 118,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES (injected once)
// ─────────────────────────────────────────────────────────────────────────────

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

  :root {
    --bg:          #0A0A0F;
    --surface:     #0F0F1A;
    --surface2:    #131320;
    --border:      rgba(255,255,255,0.06);
    --border2:     rgba(255,255,255,0.10);
    --border3:     rgba(255,255,255,0.16);
    --accent:      #00FF94;
    --accent-rgb:  0,255,148;
    --accent-dim:  rgba(0,255,148,0.10);
    --accent-dim2: rgba(0,255,148,0.06);
    --danger:      #FF3B3B;
    --danger-dim:  rgba(255,59,59,0.10);
    --warning:     #FFB800;
    --warning-dim: rgba(255,184,0,0.10);
    --info:        #3B8BFF;
    --text:        #E8E8F0;
    --text2:       #A8A8C0;
    --text-muted:  #6B7280;
    --text-subtle: #3D3D55;
    --mono:        'JetBrains Mono', monospace;
    --sans:        'Inter', sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: auto; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  ::selection { background: var(--accent); color: #000; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--text-subtle); border-radius: 2px; }

  /* ── Canvas vignette ── */
  .canvas-vignette {
    background:
      radial-gradient(ellipse at 30% 60%, rgba(10,10,15,0.05) 0%, rgba(10,10,15,0.72) 100%),
      linear-gradient(to bottom, rgba(10,10,15,0.40) 0%, transparent 40%, transparent 60%, rgba(10,10,15,0.90) 100%);
  }

  /* ── Scanline overlay ── */
  .scanlines::after {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 3px,
      rgba(0,0,0,0.025) 3px,
      rgba(0,0,0,0.025) 4px
    );
    pointer-events: none;
    z-index: 2;
  }

  /* ── Grid texture bg ── */
  .grid-bg {
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  /* ── Animations ── */
  @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes spin     { to{transform:rotate(360deg)} }
  @keyframes fadeUp   { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes ticker   { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  @keyframes shimmer  { 0%{background-position:200% center} 100%{background-position:-200% center} }

  @keyframes pulseRing {
    0%   { transform:scale(1); opacity:0.7; }
    100% { transform:scale(2.8); opacity:0; }
  }

  @keyframes alertGlow {
    0%,100% { box-shadow: 0 0 0 0 rgba(255,59,59,0.35); }
    50%     { box-shadow: 0 0 0 5px rgba(255,59,59,0); }
  }

  @keyframes accentGlow {
    0%,100% { box-shadow: 0 0 0 0 rgba(0,255,148,0.35); }
    50%     { box-shadow: 0 0 0 6px rgba(0,255,148,0); }
  }

  .blink       { animation: blink 1s step-end infinite; }
  .spin        { animation: spin 2s linear infinite; }
  .alert-glow  { animation: alertGlow 2s ease-in-out infinite; }
  .accent-glow { animation: accentGlow 2.5s ease-in-out infinite; }

  .ticker-track { animation: ticker 28s linear infinite; }
  .ticker-track:hover { animation-play-state: paused; }

  /* ── Section reveal ── */
  .reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.75s cubic-bezier(0.16,1,0.3,1),
                transform 0.75s cubic-bezier(0.16,1,0.3,1);
  }
  .reveal.in { opacity: 1; transform: none; }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }

  /* ── Pulse dot ── */
  .pulse-dot {
    position: relative;
    display: inline-block;
    width: 7px; height: 7px;
  }
  .pulse-dot-core {
    position: absolute; inset: 0;
    border-radius: 50%;
  }
  .pulse-dot-ring {
    position: absolute; inset: -3px;
    border-radius: 50%;
    animation: pulseRing 1.8s ease-out infinite;
  }

  /* ── Card hover ── */
  .card-hover {
    transition: border-color 0.25s, background 0.25s;
    cursor: default;
  }
  .card-hover:hover { border-color: var(--border2) !important; }

  /* ── Threat card top bar ── */
  .threat-bar { transition: opacity 0.3s; }

  /* ── Button ── */
  .btn-primary {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.07em;
    padding: 13px 28px;
    background: var(--accent);
    color: #000;
    border: none;
    cursor: pointer;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    transition: opacity 0.2s, transform 0.15s;
    text-transform: uppercase;
  }
  .btn-primary:hover  { opacity: 0.88; transform: translateY(-1px); }
  .btn-primary:active { transform: none; opacity: 1; }

  .btn-ghost {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.07em;
    padding: 13px 28px;
    background: transparent;
    color: var(--text-muted);
    border: 1px solid var(--border2);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    transition: border-color 0.2s, color 0.2s, transform 0.15s;
    text-transform: uppercase;
  }
  .btn-ghost:hover { border-color: var(--border3); color: var(--text); transform: translateY(-1px); }

  /* ── Monospace label ── */
  .mono-label {
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--text-subtle);
  }

  /* ── Tag/badge ── */
  .tag {
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.08em;
    padding: 2px 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`;

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function severityColor(s: string): string {
  if (s === "CRIT" || s === "CRITICAL") return "var(--danger)";
  if (s === "HIGH") return "#FF6B35";
  if (s === "MED")  return "var(--warning)";
  return "var(--text-subtle)";
}

function statusColor(s: string): string {
  if (s === "PROTECTED") return "var(--accent)";
  if (s === "ALERT")     return "var(--danger)";
  if (s === "PAUSED")    return "var(--danger)";
  if (s === "MONITORING" || s === "MONITORING") return "var(--warning)";
  if (s === "CLEARED")   return "var(--text-subtle)";
  return "var(--text-muted)";
}

function cx(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/** Intersection-observer-based reveal wrapper */
function Reveal({
  children,
  delay = 0,
  className = "",
  style: extraStyle,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setVis(true); obs.disconnect(); }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx("reveal", vis && "in", className)}
      style={{ transitionDelay: `${delay}s`, ...extraStyle }}
    >
      {children}
    </div>
  );
}

/** Pulsing status dot */
function PulseDot({
  color = "var(--accent)",
  size = 7,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <span className="pulse-dot" style={{ width: size, height: size }}>
      <span className="pulse-dot-ring" style={{ background: color, opacity: 0.35 }} />
      <span
        className="pulse-dot-core"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
    </span>
  );
}

/** Section eyebrow */
function Eyebrow({ n, label, color = "var(--accent)" }: { n: string; label: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color, letterSpacing: "0.18em" }}>
        {n} / {label}
      </span>
      <div style={{ height: 1, width: 48, background: color, opacity: 0.25 }} />
    </div>
  );
}

/** Detect micro-diagram */
function DetectDiagram() {
  return (
    <svg viewBox="0 0 260 90" width="100%" height="90" fill="none">
      {/* Stream blocks */}
      {[0,1,2,3,4,5].map(i => (
        <rect
          key={i} x={i * 40 + 4} y={24} width={34} height={18} rx={2}
          fill="rgba(255,255,255,0.03)"
          stroke={i === 2 ? "rgba(255,59,59,0.5)" : "rgba(255,255,255,0.06)"}
          strokeWidth={1}
        />
      ))}
      {/* Anomaly highlight */}
      <rect x={84} y={22} width={36} height={22} rx={2}
        fill="rgba(255,59,59,0.08)" stroke="rgba(255,59,59,0.45)" strokeWidth={1}
      />
      <circle cx={102} cy={33} r={4} fill="var(--danger)" />
      {/* Scan beam */}
      <line x1={0} y1={33} x2={260} y2={33} stroke="rgba(0,255,148,0.12)" strokeWidth={1} />
      {/* Rule match arrow */}
      <path d="M102 46 L102 58" stroke="rgba(255,59,59,0.4)" strokeWidth={1} strokeDasharray="3 2" />
      <rect x={68} y={60} width={68} height={14} rx={2}
        fill="rgba(255,59,59,0.08)" stroke="rgba(255,59,59,0.25)" strokeWidth={1}
      />
      <text x={74} y={71} fontFamily="JetBrains Mono" fontSize={7.5} fill="#FF6B6B">RULE MATCH ×3</text>
      {/* Label */}
      <text x={0} y={88} fontFamily="JetBrains Mono" fontSize={7.5} fill="#3D3D55">TX STREAM — 2.4M tx/min</text>
      <text x={180} y={88} fontFamily="JetBrains Mono" fontSize={7.5} fill="var(--accent)">P99 &lt; 50ms</text>
    </svg>
  );
}

/** Contain micro-diagram */
function ContainDiagram() {
  const nodes: [number, number][] = [[44, 24], [216, 24], [44, 66], [216, 66]];
  return (
    <svg viewBox="0 0 260 90" width="100%" height="90" fill="none">
      {/* Containment rings */}
      <circle cx={130} cy={45} r={38} fill="none" stroke="rgba(255,184,0,0.08)" strokeWidth={8} />
      <circle cx={130} cy={45} r={24} fill="rgba(255,184,0,0.05)" stroke="rgba(255,184,0,0.2)" strokeWidth={1} strokeDasharray="4 3" />
      <circle cx={130} cy={45} r={10} fill="rgba(255,184,0,0.15)" stroke="rgba(255,184,0,0.5)" strokeWidth={1} />
      {/* Satellite nodes */}
      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <line x1={130} y1={45} x2={cx} y2={cy} stroke="rgba(255,184,0,0.15)" strokeWidth={1} strokeDasharray="3 3" />
          <circle cx={cx} cy={cy} r={8} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
          <circle cx={cx} cy={cy} r={3} fill="rgba(255,184,0,0.6)" />
        </g>
      ))}
      {/* Score badge */}
      <rect x={108} y={38} width={44} height={14} rx={2} fill="rgba(10,10,15,0.85)" />
      <text x={113} y={48.5} fontFamily="JetBrains Mono" fontSize={7.5} fill="var(--warning)">RISK: 0.94</text>
      <text x={0} y={88} fontFamily="JetBrains Mono" fontSize={7.5} fill="#3D3D55">BAYESIAN RISK ENGINE — 32 BLOCK WINDOW</text>
    </svg>
  );
}

/** Pause micro-diagram */
function PauseDiagram() {
  return (
    <svg viewBox="0 0 260 90" width="100%" height="90" fill="none">
      {/* Protocol block */}
      <rect x={55} y={8} width={150} height={40} rx={2}
        fill="rgba(255,59,59,0.06)" stroke="rgba(255,59,59,0.3)" strokeWidth={1}
      />
      <text x={72} y={24} fontFamily="JetBrains Mono" fontSize={8.5} fill="#E8E8F0">DeFi PROTOCOL</text>
      <text x={88} y={36} fontFamily="JetBrains Mono" fontSize={8} fill="var(--danger)">● PAUSED</text>
      {/* Pause bars */}
      <rect x={100} y={16} width={11} height={22} rx={1} fill="var(--danger)" opacity={0.75} />
      <rect x={149} y={16} width={11} height={22} rx={1} fill="var(--danger)" opacity={0.75} />
      {/* Connector */}
      <path d="M130 50 L130 64" stroke="rgba(0,255,148,0.5)" strokeWidth={1} />
      <polygon points="126,63 134,63 130,70" fill="var(--accent)" opacity={0.6} />
      {/* Guardian TX */}
      <rect x={64} y={70} width={132} height={16} rx={2}
        fill="rgba(0,255,148,0.07)" stroke="rgba(0,255,148,0.28)" strokeWidth={1}
      />
      <text x={79} y={81.5} fontFamily="JetBrains Mono" fontSize={8} fill="var(--accent)">GUARDIAN TX — 1 SLOT</text>
      <text x={0} y={90} fontFamily="JetBrains Mono" fontSize={7.5} fill="#3D3D55">ON-CHAIN PAUSE — NO MULTISIG DELAY</text>
    </svg>
  );
}

/** Infrastructure topology diagram */
function InfraDiagram() {
  const nodes = [
    { x: 200, y: 54,  r: 22, label: "Validators",   color: "var(--accent)",   sub: "236 active" },
    { x: 68,  y: 148, r: 18, label: "DEX Pools",    color: "var(--accent)",   sub: "AMM/CLMM"   },
    { x: 332, y: 148, r: 18, label: "Lending",      color: "var(--accent)",   sub: "Collateral"  },
    { x: 44,  y: 268, r: 15, label: "Custody",      color: "var(--warning)",  sub: "Exchange"    },
    { x: 200, y: 290, r: 17, label: "Vaults",       color: "var(--accent)",   sub: "Yield"       },
    { x: 356, y: 268, r: 15, label: "Bridges",      color: "var(--danger)",   sub: "Cross-chain" },
  ] as const;

  const edges: [number, number][] = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[4,3],[4,5]];

  return (
    <svg viewBox="0 0 400 340" width="100%" style={{ display: "block" }}>
      <defs>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,255,148,0.1)" />
          <stop offset="100%" stopColor="rgba(0,255,148,0)" />
        </radialGradient>
      </defs>

      {/* Edges */}
      {edges.map(([a, b], i) => {
        const na = nodes[a], nb = nodes[b];
        return (
          <line key={i}
            x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
            stroke="rgba(0,255,148,0.1)" strokeWidth={1} strokeDasharray="5 4"
          />
        );
      })}

      {/* SentinelGuard hub */}
      <circle cx={200} cy={180} r={52} fill="url(#centerGrad)" stroke="rgba(0,255,148,0.1)" strokeWidth={1} strokeDasharray="8 5" />
      <circle cx={200} cy={180} r={32} fill="rgba(0,255,148,0.05)" stroke="rgba(0,255,148,0.22)" strokeWidth={1} />
      <circle cx={200} cy={180} r={16} fill="rgba(0,255,148,0.1)" stroke="rgba(0,255,148,0.45)" strokeWidth={1} />
      <text x={200} y={175} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={7.5} fill="var(--accent)" fontWeight="700">SENTINEL</text>
      <text x={200} y={186} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={7.5} fill="var(--accent)" fontWeight="700">GUARD</text>

      {/* Spoke lines to hub */}
      {nodes.map((n, i) => (
        <line key={i}
          x1={n.x} y1={n.y} x2={200} y2={180}
          stroke={`${n.color.replace("var(", "").replace(")", "")}`}
          style={{ stroke: n.color, opacity: 0.12 }}
          strokeWidth={1}
        />
      ))}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i} filter="url(#nodeGlow)">
          <circle cx={n.x} cy={n.y} r={n.r}
            fill="rgba(15,15,26,0.95)"
            stroke={n.color} strokeWidth={1} strokeOpacity={0.45}
          />
          <circle cx={n.x} cy={n.y} r={5} fill={n.color} opacity={0.85} />
          <text x={n.x} y={n.y + n.r + 11}
            textAnchor="middle" fontFamily="JetBrains Mono" fontSize={8.5} fill="#E8E8F0">
            {n.label}
          </text>
          <text x={n.x} y={n.y + n.r + 21}
            textAnchor="middle" fontFamily="JetBrains Mono" fontSize={7} fill="#3D3D55">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Mini section divider line */
function Divider() {
  return (
    <div style={{
      height: 1,
      background: "var(--border)",
      margin: "0 80px",
    }} />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function SentinelGuardPage() {
  // ── Canvas / frame scrubbing ────────────────────────────────────────────────
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const heroRef        = useRef<HTMLDivElement>(null);
  const framesRef      = useRef<HTMLImageElement[]>([]);
  const currentFrame   = useRef(0);

  const [loaded, setLoaded]   = useState(0);
  const [ready, setReady]     = useState(false);

  // ── Live dashboard state ────────────────────────────────────────────────────
  const [activeAlertIdx, setActiveAlertIdx] = useState(0);
  const [tick, setTick]                     = useState(0);
  const [utcTime, setUtcTime]               = useState("");
  const [navScrolled, setNavScrolled]       = useState(false);

  // UTC clock + alert rotation + micro-tick
  useEffect(() => {
    const fmt = () => new Date().toISOString().replace("T", "  ").slice(0, 22) + " UTC";
    setUtcTime(fmt());
    const clockIv  = setInterval(() => setUtcTime(fmt()), 1000);
    const alertIv  = setInterval(() => setActiveAlertIdx(a => (a + 1) % LIVE_ALERTS.length), 3200);
    const tickIv   = setInterval(() => setTick(t => t + 1), 1800);
    return () => { clearInterval(clockIv); clearInterval(alertIv); clearInterval(tickIv); };
  }, []);

  // Nav shadow on scroll
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Draw frame to canvas ───────────────────────────────────────────────────
  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = framesRef.current[idx];
    if (!img?.complete || !img.naturalWidth) return;

    const { width: cw, height: ch } = canvas;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale, dh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }, []);

  // ── Preload frames ─────────────────────────────────────────────────────────
  useEffect(() => {
    let n = 0;
    framesRef.current = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        n++;
        setLoaded(n);
        if (n === 1) drawFrame(0);
        if (n === TOTAL_FRAMES) setReady(true);
      };
      img.onerror = () => { n++; setLoaded(n); if (n === TOTAL_FRAMES) setReady(true); };
      framesRef.current.push(img);
    }
  }, [drawFrame]);

  // ── Canvas resize ─────────────────────────────────────────────────────────
  useEffect(() => {
    const resize = () => {
      const c = canvasRef.current;
      if (!c) return;
      c.width  = window.innerWidth;
      c.height = window.innerHeight;
      drawFrame(currentFrame.current);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  // ── GSAP ScrollTrigger (dynamic import) ──────────────────────────────────
  useEffect(() => {
    let ctx: any;

    const init = async () => {
      const { gsap }          = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const hero = heroRef.current;
      if (!hero) return;

      // Create a GSAP context so we can cleanly revert
      ctx = gsap.context(() => {

        // ── Frame-scrubbing ScrollTrigger ──────────────────────────────────
        ScrollTrigger.create({
          trigger: hero,
          start:   "top top",
          end:     `+=${window.innerHeight * 4}`,
          pin:     true,
          scrub:   0.85,
          onUpdate(self) {
            const idx = Math.min(
              Math.floor(self.progress * (TOTAL_FRAMES - 1)),
              TOTAL_FRAMES - 1
            );
            if (idx !== currentFrame.current) {
              currentFrame.current = idx;
              drawFrame(idx);
            }
          },
        });

        // ── Hero text parallax ────────────────────────────────────────────
        gsap.utils.toArray<HTMLElement>(".sg-hero-line").forEach((el, i) => {
          gsap.to(el, {
            y:       -(30 + i * 20),
            opacity: 0.2,
            ease:    "none",
            scrollTrigger: {
              trigger: hero,
              start:   "top top",
              end:     `+=${window.innerHeight * 2}`,
              scrub:   1.4,
            },
          });
        });

        // ── Status panel slide out ────────────────────────────────────────
        gsap.to(".sg-status-panel", {
          x:       60,
          opacity: 0,
          ease:    "none",
          scrollTrigger: {
            trigger: hero,
            start:   "top top",
            end:     `+=${window.innerHeight}`,
            scrub:   1.2,
          },
        });

      }, hero);
    };

    init();
    return () => ctx?.revert();
  }, [drawFrame]); // re-run if drawFrame changes (it's stable)

  // ─── Derived mock values that update on tick ──────────────────────────────
  const liveCounters = useMemo(() => ({
    events:   (1847 + (tick % 5) * 3).toLocaleString(),
    latency:  312 + (tick % 7) - 3,
    block:    338_441_202 + tick * 2,
    tvlProt:  4.82 + (tick % 3) * 0.01,
  }), [tick]);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      {/* Inject global CSS */}
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />

      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>

        {/* ══════════════════════════════════════════════════════════════════
            NAV
        ══════════════════════════════════════════════════════════════════ */}
        <nav style={{
          position:       "fixed",
          top:            0,
          left:           0,
          right:          0,
          zIndex:         200,
          height:         56,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          padding:        "0 48px",
          borderBottom:   `1px solid ${navScrolled ? "var(--border)" : "transparent"}`,
          backdropFilter: "blur(24px)",
          background:     `rgba(10,10,15,${navScrolled ? 0.92 : 0.6})`,
          transition:     "background 0.4s, border-color 0.4s",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <PulseDot color="var(--accent)" size={7} />
            <span style={{
              fontFamily:    "var(--mono)",
              fontSize:      12,
              fontWeight:    700,
              letterSpacing: "0.12em",
              color:         "var(--text)",
            }}>SENTINELGUARD</span>
            <div style={{
              marginLeft:  8,
              padding:     "2px 8px",
              border:      "1px solid var(--accent)",
              background:  "var(--accent-dim2)",
              fontFamily:  "var(--mono)",
              fontSize:    8,
              letterSpacing: "0.1em",
              color:       "var(--accent)",
            }}>SOL MAINNET</div>
          </div>

          {/* Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {["Architecture", "Live Feed", "Docs", "Request Access"].map(item => (
              <a key={item} href="#" style={{
                fontFamily:    "var(--mono)",
                fontSize:      10,
                letterSpacing: "0.08em",
                color:         item === "Request Access" ? "var(--accent)" : "var(--text-muted)",
                textDecoration: "none",
                borderBottom:  item === "Request Access" ? "1px solid var(--accent)" : "none",
                paddingBottom: item === "Request Access" ? 2 : 0,
                transition:    "color 0.2s",
              }}
                onMouseEnter={e => { if (item !== "Request Access") e.currentTarget.style.color = "var(--text)"; }}
                onMouseLeave={e => { if (item !== "Request Access") e.currentTarget.style.color = "var(--text-muted)"; }}
              >
                {item.toUpperCase()}
              </a>
            ))}
          </div>
        </nav>

        {/* ══════════════════════════════════════════════════════════════════
            HERO — Canvas + overlay
        ══════════════════════════════════════════════════════════════════ */}
        <div
          ref={heroRef}
          className="scanlines"
          style={{
            position: "relative",
            width:    "100vw",
            height:   "100vh",
            overflow: "hidden",
          }}
        >
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }}
          />

          {/* Vignette */}
          <div
            className="canvas-vignette"
            style={{ position: "absolute", inset: 0, zIndex: 1 }}
          />

          {/* Frame-load progress bar */}
          {!ready && (
            <>
              <div style={{
                position:   "absolute",
                bottom:     0,
                left:       0,
                height:     2,
                background: "var(--accent)",
                width:      `${(loaded / TOTAL_FRAMES) * 100}%`,
                transition: "width 0.1s",
                zIndex:     50,
                boxShadow:  "0 0 12px var(--accent)",
              }} />
              <div style={{
                position:   "absolute",
                bottom:     12,
                right:      48,
                fontFamily: "var(--mono)",
                fontSize:   9,
                color:      "var(--accent)",
                letterSpacing: "0.12em",
                zIndex:     50,
              }}>
                LOADING SEQUENCE — {Math.round((loaded / TOTAL_FRAMES) * 100)}%
              </div>
            </>
          )}

          {/* ── Hero body ────────────────────────────────────────────────── */}
          <div style={{
            position:        "absolute",
            inset:           0,
            zIndex:          10,
            display:         "flex",
            flexDirection:   "column",
            justifyContent:  "center",
            padding:         "0 80px",
            paddingTop:      56,
          }}>

            {/* LEFT: hero copy */}
            <div style={{ maxWidth: 580 }}>
              {/* Eyebrow */}
              <div className="sg-hero-line" style={{
                display:    "flex",
                alignItems: "center",
                gap:        12,
                marginBottom: 28,
              }}>
                <div style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: "var(--accent)", boxShadow: "0 0 14px var(--accent)",
                }} />
                <span style={{
                  fontFamily:    "var(--mono)",
                  fontSize:      10,
                  letterSpacing: "0.22em",
                  color:         "var(--accent)",
                }}>AUTONOMOUS SOLANA DEFENSE</span>
                <div style={{ height: 1, width: 48, background: "var(--accent)", opacity: 0.3 }} />
              </div>

              {/* H1 */}
              <h1 className="sg-hero-line" style={{
                fontFamily:    "var(--mono)",
                fontSize:      "clamp(38px, 5vw, 62px)",
                fontWeight:    700,
                lineHeight:    1.04,
                letterSpacing: "-0.02em",
                color:         "var(--text)",
                marginBottom:  24,
              }}>
                Exploit Detection<br />
                <span style={{ color: "var(--accent)" }}>Before Funds</span><br />
                Drain.
              </h1>

              {/* Subline */}
              <p className="sg-hero-line" style={{
                fontFamily:  "var(--sans)",
                fontSize:    15,
                fontWeight:  300,
                color:       "var(--text2)",
                lineHeight:  1.72,
                marginBottom: 40,
                maxWidth:    440,
              }}>
                Sub-400ms detection and automated protocol pausing<br />
                for high-value DeFi systems operating on Solana.
              </p>

              {/* CTA row */}
              <div className="sg-hero-line" style={{
                display:      "flex",
                gap:          12,
                marginBottom: 52,
                flexWrap:     "wrap",
              }}>
                <button className="btn-primary">
                  Request Demo <ArrowRight size={14} />
                </button>
                <button className="btn-ghost">
                  View Live Feed <Activity size={14} />
                </button>
              </div>

              {/* Trust strip */}
              <div className="sg-hero-line" style={{
                display:    "flex",
                alignItems: "center",
                gap:        16,
                paddingTop: 24,
                borderTop:  "1px solid var(--border)",
              }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.16em", color: "var(--text-subtle)" }}>PROTECTING</span>
                {["Protocols", "Exchanges", "Liquidity Vaults"].map((item, i) => (
                  <React.Fragment key={item}>
                    {i > 0 && <span style={{ color: "var(--text-subtle)", fontSize: 8 }}>·</span>}
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                      {item.toUpperCase()}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* RIGHT: status panel */}
            <div
              className="sg-status-panel"
              style={{
                position:       "absolute",
                right:          80,
                top:            "50%",
                transform:      "translateY(-50%)",
                width:          270,
                border:         "1px solid var(--border2)",
                background:     "rgba(15,15,26,0.88)",
                backdropFilter: "blur(28px)",
              }}
            >
              {/* Panel header */}
              <div style={{
                display:        "flex",
                justifyContent: "space-between",
                alignItems:     "center",
                padding:        "12px 18px",
                borderBottom:   "1px solid var(--border)",
              }}>
                <span className="mono-label">SYSTEM STATUS</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <PulseDot size={6} color="var(--accent)" />
                  <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--accent)", letterSpacing: "0.1em" }}>OPERATIONAL</span>
                </div>
              </div>

              {/* Rows */}
              {[
                { k: "DETECT LATENCY",    v: `${liveCounters.latency}ms`,             c: "var(--accent)"  },
                { k: "PROTOCOLS",         v: "47 monitored",                           c: "var(--text)"    },
                { k: "ACTIVE RULES",      v: "312",                                    c: "var(--text)"    },
                { k: "EVENTS / BLOCK",    v: liveCounters.events,                      c: "var(--accent)"  },
                { k: "CURRENT BLOCK",     v: liveCounters.block.toLocaleString(),      c: "var(--text2)"   },
                { k: "TVL PROTECTED",     v: `$${liveCounters.tvlProt.toFixed(2)}B`,   c: "var(--accent)"  },
              ].map(row => (
                <div key={row.k} style={{
                  display:        "flex",
                  justifyContent: "space-between",
                  alignItems:     "center",
                  padding:        "9px 18px",
                  borderBottom:   "1px solid var(--border)",
                }}>
                  <span className="mono-label" style={{ fontSize: 8 }}>{row.k}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: row.c, fontWeight: 500 }}>{row.v}</span>
                </div>
              ))}

              {/* Timestamp */}
              <div style={{
                padding:    "10px 18px",
                fontFamily: "var(--mono)",
                fontSize:   8,
                color:      "var(--text-subtle)",
                letterSpacing: "0.06em",
              }}>
                {utcTime || "—"}
              </div>
            </div>
          </div>

          {/* ── Bottom ticker ─────────────────────────────────────────────── */}
          <div style={{
            position:   "absolute",
            bottom:     0,
            left:       0,
            right:      0,
            zIndex:     20,
            height:     32,
            borderTop:  "1px solid var(--border)",
            background: "rgba(10,10,15,0.92)",
            display:    "flex",
            alignItems: "center",
            overflow:   "hidden",
            gap:        0,
          }}>
            <div style={{
              flexShrink:    0,
              padding:       "0 18px",
              borderRight:   "1px solid var(--border)",
              height:        "100%",
              display:       "flex",
              alignItems:    "center",
              gap:           7,
            }}>
              <PulseDot color="var(--danger)" size={5} />
              <span className="mono-label" style={{ color: "var(--danger)" }}>LIVE</span>
            </div>
            <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
              <div className="ticker-track" style={{ display: "flex", gap: 64, whiteSpace: "nowrap" }}>
                {[...LIVE_ALERTS, ...LIVE_ALERTS, ...LIVE_ALERTS].map((a, i) => (
                  <span key={i} style={{
                    fontFamily:  "var(--mono)",
                    fontSize:    9,
                    letterSpacing: "0.06em",
                    color:       (a.severity === "CRIT" || a.severity === "HIGH") ? "var(--danger)" : "var(--text-subtle)",
                  }}>
                    [{a.id}] {a.protocol.toUpperCase()} — {a.type.toUpperCase()} — {a.status}
                  </span>
                ))}
              </div>
            </div>
            <div style={{
              flexShrink:  0,
              padding:     "0 18px",
              borderLeft:  "1px solid var(--border)",
              height:      "100%",
              display:     "flex",
              alignItems:  "center",
            }}>
              <span className="mono-label">BLK {(338_441_202 + tick * 2).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 2 — HOW IT WORKS
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{ padding: "120px 80px", borderTop: "1px solid var(--border)" }}>
          <Reveal>
            <Eyebrow n="02" label="MECHANISM" />
            <h2 style={{ fontFamily: "var(--mono)", fontSize: 36, fontWeight: 700, color: "var(--text)", marginBottom: 72 }}>
              How SentinelGuard Works
            </h2>
          </Reveal>

          <div style={{
            display:             "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap:                 2,
          }}>
            {[
              {
                step:    "01",
                title:   "Detect",
                icon:    <Eye size={16} />,
                diagram: <DetectDiagram />,
                desc:    "Real-time transaction stream analysis against 312+ behavioral signatures. Every instruction decoded at the Geyser plugin layer — sub-block latency, zero missed events.",
                metrics: [
                  ["Throughput",  "2.4M tx/min"],
                  ["Rule Depth",  "312 sigs"],
                  ["Block Lag",   "< 50ms"],
                ],
              },
              {
                step:    "02",
                title:   "Contain",
                icon:    <Shield size={16} />,
                diagram: <ContainDiagram />,
                desc:    "Isolation of suspicious transaction flows with full protocol context. Bayesian risk scoring across 32-block windows. False positive rate under 0.01%.",
                metrics: [
                  ["Risk Model",  "Bayesian"],
                  ["Context",     "32 blocks"],
                  ["FP Rate",     "< 0.01%"],
                ],
              },
              {
                step:    "03",
                title:   "Pause",
                icon:    <Pause size={16} />,
                diagram: <PauseDiagram />,
                desc:    "Single on-chain guardian transaction triggers full protocol pause. Human-in-the-loop escalation with complete exploit trace surfaced within 400ms of detection.",
                metrics: [
                  ["Pause",       "1 TX"],
                  ["Escalation",  "< 400ms"],
                  ["Recovery",    "Manual / Auto"],
                ],
              },
            ].map((blk, i) => (
              <Reveal key={blk.step} delay={i * 0.1}>
                <div
                  className="card-hover"
                  style={{
                    background: "var(--surface)",
                    border:     "1px solid var(--border)",
                    padding:    36,
                    height:     "100%",
                    position:   "relative",
                    overflow:   "hidden",
                  }}
                >
                  {/* Ghost number */}
                  <div style={{
                    position:   "absolute",
                    top:        12,
                    right:      20,
                    fontFamily: "var(--mono)",
                    fontSize:   80,
                    fontWeight: 700,
                    color:      "var(--text-subtle)",
                    opacity:    0.2,
                    lineHeight: 1,
                    userSelect: "none",
                  }}>
                    {blk.step}
                  </div>

                  {/* Diagram */}
                  <div style={{ marginBottom: 28 }}>{blk.diagram}</div>

                  {/* Title */}
                  <div style={{
                    display:    "flex",
                    alignItems: "center",
                    gap:        10,
                    color:      "var(--accent)",
                    marginBottom: 14,
                  }}>
                    {blk.icon}
                    <span style={{ fontFamily: "var(--mono)", fontSize: 15, fontWeight: 700, letterSpacing: "0.06em" }}>
                      {blk.title}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontFamily: "var(--sans)",
                    fontSize:   13,
                    color:      "var(--text-muted)",
                    lineHeight: 1.75,
                    marginBottom: 28,
                  }}>
                    {blk.desc}
                  </p>

                  {/* Metrics */}
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
                    {blk.metrics.map(([k, v]) => (
                      <div key={k} style={{
                        display:        "flex",
                        justifyContent: "space-between",
                        marginBottom:   8,
                      }}>
                        <span className="mono-label" style={{ fontSize: 8 }}>{k}</span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text)", fontWeight: 500 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 3 — LIVE DEFENSE DASHBOARD
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{
          padding:    "120px 80px",
          background: "var(--surface)",
          borderTop:  "1px solid var(--border)",
        }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 56 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <PulseDot color="var(--danger)" size={6} />
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--danger)", letterSpacing: "0.18em" }}>
                    03 / LIVE OPERATIONS
                  </span>
                </div>
                <h2 style={{ fontFamily: "var(--mono)", fontSize: 36, fontWeight: 700, color: "var(--text)" }}>
                  Defense Operations Console
                </h2>
              </div>
              <div style={{
                padding:    "8px 16px",
                border:     "1px solid var(--border)",
                background: "var(--bg)",
                fontFamily: "var(--mono)",
                fontSize:   9,
                color:      "var(--text-subtle)",
                letterSpacing: "0.08em",
              }}>
                {utcTime || "—"}
              </div>
            </div>
          </Reveal>

          {/* ── KPI strip ─────────────────────────────────────────────────── */}
          <Reveal>
            <div style={{
              display:             "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap:                 2,
              marginBottom:        2,
            }}>
              {[
                { label: "TVL PROTECTED",    value: `$${liveCounters.tvlProt.toFixed(2)}B`, delta: "+$124M 24h",  up: true  },
                { label: "ACTIVE MONITORS",  value: "47",                                    delta: "3 on alert",  up: null  },
                { label: "ALERTS TODAY",     value: "23",                                    delta: "↑4 vs avg",   up: false },
                { label: "AUTO-PAUSES",      value: "2",                                     delta: "last 24h",    up: null  },
                { label: "AVG DETECT",       value: `${liveCounters.latency}ms`,             delta: "P95: 389ms",  up: true  },
                { label: "UPTIME",           value: "99.97%",                                delta: "SLA: 99.9%",  up: true  },
              ].map((s, i) => (
                <div key={i} style={{
                  background: "var(--bg)",
                  border:     "1px solid var(--border)",
                  padding:    "16px 20px",
                }}>
                  <div className="mono-label" style={{ marginBottom: 8 }}>{s.label}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 20, fontWeight: 700, color: "var(--text)", marginBottom: 5 }}>
                    {s.value}
                  </div>
                  <div style={{
                    fontFamily:  "var(--mono)",
                    fontSize:    9,
                    color:       s.up === true ? "var(--accent)" : s.up === false ? "var(--danger)" : "var(--text-subtle)",
                  }}>
                    {s.delta}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ── Main grid ─────────────────────────────────────────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 360px", gap: 2, marginBottom: 2 }}>

            {/* Protocol status */}
            <Reveal>
              <div style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "100%" }}>
                <div style={{
                  padding:        "12px 20px",
                  borderBottom:   "1px solid var(--border)",
                  display:        "flex",
                  justifyContent: "space-between",
                  alignItems:     "center",
                }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>PROTOCOL STATUS</span>
                  <span className="mono-label">6 MONITORED</span>
                </div>
                {PROTOCOLS.map((p, i) => (
                  <div key={p.name} style={{
                    padding:      "11px 20px",
                    borderBottom: i < PROTOCOLS.length - 1 ? "1px solid var(--border)" : "none",
                    display:      "grid",
                    gridTemplateColumns: "1fr auto auto auto",
                    gap:          14,
                    alignItems:   "center",
                    background:   p.status === "ALERT" ? "rgba(255,59,59,0.02)" : "transparent",
                  }}>
                    <div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text)", marginBottom: 2 }}>{p.name}</div>
                      <div className="mono-label" style={{ fontSize: 7.5 }}>{p.chain} · {p.uptime} uptime</div>
                    </div>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-muted)" }}>{p.tvl}</span>
                    {p.alerts > 0
                      ? <span className="tag" style={{
                          background: "var(--danger-dim)", color: "var(--danger)",
                          border: "1px solid rgba(255,59,59,0.2)",
                        }}>{p.alerts}</span>
                      : <span />
                    }
                    <span className="tag" style={{
                      background: p.status === "PROTECTED" ? "var(--accent-dim)" : p.status === "ALERT" ? "var(--danger-dim)" : "var(--warning-dim)",
                      color:      statusColor(p.status),
                      border:     `1px solid ${p.status === "PROTECTED" ? "rgba(0,255,148,0.18)" : p.status === "ALERT" ? "rgba(255,59,59,0.18)" : "rgba(255,184,0,0.18)"}`,
                    }}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Live alert feed */}
            <Reveal delay={0.1}>
              <div style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "100%" }}>
                <div style={{
                  padding:        "12px 20px",
                  borderBottom:   "1px solid var(--border)",
                  display:        "flex",
                  justifyContent: "space-between",
                  alignItems:     "center",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <PulseDot color="var(--danger)" size={5} />
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>LIVE ALERT FEED</span>
                  </div>
                  <span className="mono-label">STREAMING</span>
                </div>
                {LIVE_ALERTS.map((a, i) => (
                  <div key={a.id} style={{
                    padding:      "12px 20px",
                    borderBottom: i < LIVE_ALERTS.length - 1 ? "1px solid var(--border)" : "none",
                    background:   i === activeAlertIdx ? "rgba(255,59,59,0.025)" : "transparent",
                    transition:   "background 0.4s",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span className="tag" style={{
                          background: a.severity === "CRIT" ? "var(--danger-dim)" : "rgba(255,107,53,0.1)",
                          color:      severityColor(a.severity),
                          border:     `1px solid ${a.severity === "CRIT" ? "rgba(255,59,59,0.25)" : "rgba(255,107,53,0.2)"}`,
                        }}>
                          {a.severity}
                        </span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text)" }}>{a.type}</span>
                      </div>
                      <span className="mono-label" style={{ fontSize: 7.5 }}>{a.time} ago</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span className="mono-label" style={{ fontSize: 7.5 }}>{a.protocol} · {a.txId}</span>
                      <span style={{
                        fontFamily:  "var(--mono)",
                        fontSize:    9,
                        color:       statusColor(a.status),
                        letterSpacing: "0.08em",
                      }}>
                        {a.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Rule fire counter */}
            <Reveal delay={0.2}>
              <div style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "100%" }}>
                <div style={{
                  padding:      "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>RULE FIRE COUNTERS</span>
                </div>
                {RULE_FIRES.map((r, i) => (
                  <div key={r.rule} style={{
                    padding:      "11px 20px",
                    borderBottom: i < RULE_FIRES.length - 1 ? "1px solid var(--border)" : "none",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: r.hot ? "var(--text)" : "var(--text-muted)" }}>
                        {r.label}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{
                          fontFamily: "var(--mono)", fontSize: 9,
                          color:      r.hot ? "var(--danger)" : "var(--text-subtle)",
                        }}>
                          {r.delta}
                        </span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 700, color: r.hot ? "var(--danger)" : "var(--text)" }}>
                          {r.count}
                        </span>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div style={{ height: 2, background: "var(--surface2)", borderRadius: 1 }}>
                      <div style={{
                        height:       "100%",
                        width:        `${Math.min((r.count / 120) * 100, 100)}%`,
                        background:   r.hot ? "var(--danger)" : "var(--text-subtle)",
                        borderRadius: 1,
                        transition:   "width 0.6s ease",
                      }} />
                    </div>
                    <div className="mono-label" style={{ marginTop: 4, fontSize: 7.5 }}>{r.rule}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* ── Detection chart ───────────────────────────────────────────── */}
          <Reveal delay={0.1}>
            <div style={{
              background: "var(--bg)",
              border:     "1px solid var(--border)",
              padding:    "24px 28px",
            }}>
              <div style={{
                display:        "flex",
                justifyContent: "space-between",
                alignItems:     "center",
                marginBottom:   24,
                paddingBottom:  14,
                borderBottom:   "1px solid var(--border)",
              }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                  DETECTION EVENTS — 24H ROLLING WINDOW
                </span>
                <div style={{ display: "flex", gap: 24 }}>
                  {[["var(--accent)", "Detections"], ["var(--danger)", "Auto-Pauses"]].map(([c, l]) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div style={{ width: 22, height: 1, background: c as string }} />
                      <span className="mono-label" style={{ fontSize: 8 }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <AreaChart data={DETECTION_DATA} margin={{ top: 2, right: 2, left: -28, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#00FF94" stopOpacity={0.14} />
                      <stop offset="95%" stopColor="#00FF94" stopOpacity={0}    />
                    </linearGradient>
                    <linearGradient id="pGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#FF3B3B" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#FF3B3B" stopOpacity={0}    />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="t"
                    tick={{ fontFamily: "'JetBrains Mono'", fontSize: 7.5, fill: "#3D3D55" }}
                    axisLine={false} tickLine={false} interval={3}
                  />
                  <YAxis
                    tick={{ fontFamily: "'JetBrains Mono'", fontSize: 7.5, fill: "#3D3D55" }}
                    axisLine={false} tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ background: "#0F0F1A", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'JetBrains Mono'", fontSize: 10, borderRadius: 0 }}
                    labelStyle={{ color: "#6B7280" }}
                    itemStyle={{ color: "#00FF94" }}
                  />
                  <Area type="monotone" dataKey="d" name="Detections" stroke="#00FF94" strokeWidth={1.5} fill="url(#dGrad)" dot={false} />
                  <Area type="monotone" dataKey="p" name="Pauses"     stroke="#FF3B3B" strokeWidth={1.5} fill="url(#pGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 4 — INFRASTRUCTURE PROTECTION
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{ padding: "120px 80px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

            {/* Copy side */}
            <div>
              <Reveal>
                <Eyebrow n="04" label="COVERAGE" />
                <h2 style={{
                  fontFamily:    "var(--mono)",
                  fontSize:      36,
                  fontWeight:    700,
                  color:         "var(--text)",
                  lineHeight:    1.1,
                  marginBottom:  24,
                }}>
                  Solana Infrastructure<br />
                  <span style={{ color: "var(--accent)" }}>Protection Layer</span>
                </h2>
                <p style={{
                  fontFamily:    "var(--sans)",
                  fontSize:      14,
                  color:         "var(--text-muted)",
                  lineHeight:    1.82,
                  marginBottom:  40,
                  maxWidth:      460,
                }}>
                  Every layer of the Solana DeFi stack — from validator nodes to 
                  liquidity vaults — monitored with institutional-grade precision. 
                  Not just event streams. Semantic understanding of protocol 
                  behaviour under real attack conditions.
                </p>
              </Reveal>

              {/* Coverage list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {[
                  { icon: <Network size={13} />, label: "Validator Nodes",   desc: "Block-level monitoring across full validator set",  count: "236" },
                  { icon: <Database size={13} />,label: "DeFi Protocols",    desc: "AMMs, lending, derivatives, perpetuals, LSTs",     count: "47"  },
                  { icon: <Lock size={13} />,    label: "Exchange Custody",  desc: "CEX hot wallet movement and drain signatures",      count: "12"  },
                  { icon: <Layers size={13} />,  label: "Liquidity Vaults",  desc: "Vault share anomaly and TVL velocity detection",    count: "89"  },
                ].map((item, i) => (
                  <Reveal key={item.label} delay={i * 0.08}>
                    <div
                      className="card-hover"
                      style={{
                        display:    "flex",
                        alignItems: "center",
                        gap:        18,
                        padding:    "14px 20px",
                        background: "var(--surface)",
                        border:     "1px solid var(--border)",
                      }}
                    >
                      <div style={{ color: "var(--accent)", flexShrink: 0 }}>{item.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text)", marginBottom: 3 }}>{item.label}</div>
                        <div style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--text-subtle)" }}>{item.desc}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: "var(--accent)" }}>{item.count}</span>
                        <ChevronRight size={11} style={{ color: "var(--text-subtle)" }} />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Diagram side */}
            <Reveal delay={0.15}>
              <div style={{
                background: "var(--surface)",
                border:     "1px solid var(--border)",
                padding:    "28px 24px",
              }}>
                <div style={{
                  display:        "flex",
                  justifyContent: "space-between",
                  alignItems:     "center",
                  marginBottom:   4,
                  paddingBottom:  14,
                  borderBottom:   "1px solid var(--border)",
                }}>
                  <span className="mono-label">NETWORK TOPOLOGY</span>
                  <div style={{ display: "flex", gap: 14 }}>
                    {[["var(--accent)", "Protected"], ["var(--warning)", "Monitor"], ["var(--danger)", "Alert"]].map(([c, l]) => (
                      <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: c as string }} />
                        <span className="mono-label" style={{ fontSize: 7 }}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <InfraDiagram />
              </div>
            </Reveal>
          </div>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 5 — RESPONSE SPEED / ARCHITECTURE
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{
          padding:    "120px 80px",
          background: "var(--surface)",
          borderTop:  "1px solid var(--border)",
        }}>
          <Reveal>
            <Eyebrow n="05" label="PERFORMANCE" />
            <h2 style={{ fontFamily: "var(--mono)", fontSize: 36, fontWeight: 700, color: "var(--text)", marginBottom: 72 }}>
              Engineering Specification
            </h2>
          </Reveal>

          {/* ── Big metrics ────────────────────────────────────────────────── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, marginBottom: 2 }}>
            {[
              {
                value: "< 400ms",
                label: "DETECTION LATENCY",
                desc:  "From transaction broadcast to rule evaluation complete. Measured P99 across all 47 monitored protocols on Solana mainnet.",
                color: "var(--accent)",
                icon:  <Clock size={14} />,
              },
              {
                value: "1 TX",
                label: "PAUSE RESPONSE",
                desc:  "A single on-chain guardian transaction triggers full protocol pause. No multi-sig. No committee vote. No delay.",
                color: "var(--warning)",
                icon:  <Zap size={14} />,
              },
              {
                value: "REAL-TIME",
                label: "EXPLOIT CONTAINMENT",
                desc:  "Continuous containment loop. Not batch. Not periodic. Every instruction in every block, evaluated without gaps.",
                color: "var(--danger)",
                icon:  <Shield size={14} />,
              },
            ].map((m, i) => (
              <Reveal key={m.label} delay={i * 0.1}>
                <div style={{
                  background: "var(--bg)",
                  border:     "1px solid var(--border)",
                  padding:    40,
                  position:   "relative",
                }}>
                  {/* Colored top bar */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: m.color }} />
                  <div style={{ color: m.color, marginBottom: 20 }}>{m.icon}</div>
                  <div style={{
                    fontFamily: "var(--mono)",
                    fontSize:   48,
                    fontWeight: 700,
                    color:      m.color,
                    lineHeight: 1,
                    marginBottom: 14,
                    letterSpacing: "-0.01em",
                  }}>
                    {m.value}
                  </div>
                  <div style={{
                    fontFamily:    "var(--mono)",
                    fontSize:      10,
                    letterSpacing: "0.16em",
                    color:         "var(--text-muted)",
                    marginBottom:  18,
                  }}>
                    {m.label}
                  </div>
                  <p style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--text-subtle)", lineHeight: 1.72 }}>
                    {m.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ── Pipeline diagram ───────────────────────────────────────────── */}
          <Reveal delay={0.15}>
            <div style={{ background: "var(--bg)", border: "1px solid var(--border)", padding: "32px 36px" }}>
              <div style={{
                display:        "flex",
                justifyContent: "space-between",
                alignItems:     "center",
                marginBottom:   28,
                paddingBottom:  16,
                borderBottom:   "1px solid var(--border)",
              }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.14em" }}>
                  DETECTION PROCESSING PIPELINE
                </span>
                <span className="mono-label">END-TO-END &lt; 400ms</span>
              </div>
              <div style={{ display: "flex", alignItems: "stretch", gap: 2 }}>
                {[
                  { label: "TX INGRESS",  sub: "Geyser Plugin",   t: "0ms",    icon: <Radio size={12} />,     color: "var(--accent)"  },
                  { label: "DECODE",      sub: "IX Parser",        t: "+12ms",  icon: <Terminal size={12} />,  color: "var(--accent)"  },
                  { label: "ENRICH",      sub: "Context Builder",  t: "+28ms",  icon: <Database size={12} />,  color: "var(--accent)"  },
                  { label: "SCORE",       sub: "Rule Engine",      t: "+180ms", icon: <Cpu size={12} />,       color: "var(--warning)" },
                  { label: "DECIDE",      sub: "Threshold Gate",   t: "+340ms", icon: <GitBranch size={12} />, color: "var(--warning)" },
                  { label: "ACT",         sub: "Guardian TX",      t: "+400ms", icon: <Zap size={12} />,       color: "var(--danger)"  },
                ].map((step, i, arr) => (
                  <React.Fragment key={step.label}>
                    <div style={{
                      flex:       1,
                      background: "var(--surface)",
                      border:     "1px solid var(--border)",
                      padding:    "18px 20px",
                      position:   "relative",
                    }}>
                      {/* Colored left accent */}
                      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2, background: step.color, opacity: 0.5 }} />
                      <div style={{ color: step.color, marginBottom: 10 }}>{step.icon}</div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text)", marginBottom: 4, fontWeight: 500 }}>{step.label}</div>
                      <div className="mono-label" style={{ fontSize: 7.5, marginBottom: 14 }}>{step.sub}</div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: step.color, fontWeight: 700 }}>{step.t}</div>
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ display: "flex", alignItems: "center", flexShrink: 0, padding: "0 1px" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12">
                          <path d="M0 6 L8 6 M5 3 L9 6 L5 9" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Latency chart ─────────────────────────────────────────────── */}
          <Reveal delay={0.2}>
            <div style={{ marginTop: 2, background: "var(--bg)", border: "1px solid var(--border)", padding: "24px 28px" }}>
              <div style={{
                display:        "flex",
                justifyContent: "space-between",
                alignItems:     "center",
                marginBottom:   20,
                paddingBottom:  14,
                borderBottom:   "1px solid var(--border)",
              }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                  DETECTION LATENCY — LIVE (ms)
                </span>
                <div style={{ display: "flex", gap: 20 }}>
                  {[["var(--accent)", "P50: 312ms"], ["var(--warning)", "P95: 389ms"], ["var(--danger)", "P99: 397ms"]].map(([c, l]) => (
                    <span key={l} style={{ fontFamily: "var(--mono)", fontSize: 9, color: c as string }}>{l}</span>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={LATENCY_DATA} margin={{ top: 2, right: 2, left: -28, bottom: 0 }}>
                  <XAxis dataKey="i" hide />
                  <YAxis
                    domain={[100, 500]}
                    tick={{ fontFamily: "'JetBrains Mono'", fontSize: 7.5, fill: "#3D3D55" }}
                    axisLine={false} tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ background: "#0F0F1A", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'JetBrains Mono'", fontSize: 10, borderRadius: 0 }}
                    labelStyle={{ color: "#6B7280" }}
                    itemStyle={{ color: "#00FF94" }}
                    formatter={(value) => [`${value as number}ms`, "Latency"]}
                    // formatter={(v: number) => [`${v}ms`, "Latency"]}
                    // formatter={(value: number | string | undefined) => [
                    //   `${value ?? 0}ms`,
                    //   "Latency"
                    // ]}
                  />
                  <Line type="monotone" dataKey="ms" stroke="#00FF94" strokeWidth={1.5} dot={false} />
                  {/* P99 reference line done via SVG hack - just use recharts */}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 6 — THREAT SCENARIOS
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{ padding: "120px 80px", borderTop: "1px solid var(--border)" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 72 }}>
              <div>
                <Eyebrow n="06" label="THREAT COVERAGE" color="var(--danger)" />
                <h2 style={{ fontFamily: "var(--mono)", fontSize: 36, fontWeight: 700, color: "var(--text)" }}>
                  Known Threat Scenarios
                </h2>
              </div>
              <div style={{
                fontFamily: "var(--mono)",
                fontSize:   10,
                color:      "var(--text-subtle)",
                letterSpacing: "0.1em",
                textAlign: "right",
                lineHeight: 1.6,
              }}>
                312 DETECTION RULES<br />
                <span style={{ color: "var(--text-muted)" }}>CONTINUOUSLY UPDATED</span>
              </div>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            {THREAT_SCENARIOS.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.08}>
                <div
                  className="card-hover"
                  style={{
                    background: "var(--surface)",
                    border:     "1px solid var(--border)",
                    padding:    36,
                    position:   "relative",
                    overflow:   "hidden",
                    height:     "100%",
                  }}
                >
                  {/* Top severity bar */}
                  <div style={{
                    position:   "absolute",
                    top:        0,
                    left:       0,
                    right:      0,
                    height:     3,
                    background: t.severity === "CRITICAL" ? "var(--danger)" : "var(--warning)",
                  }} />

                  {/* Ghost ID */}
                  <div style={{
                    position:   "absolute",
                    top:        12,
                    right:      20,
                    fontFamily: "var(--mono)",
                    fontSize:   72,
                    fontWeight: 700,
                    color:      "var(--text-subtle)",
                    opacity:    0.12,
                    lineHeight: 1,
                    userSelect: "none",
                  }}>
                    {t.id}
                  </div>

                  {/* Meta tags */}
                  <div style={{ display: "flex", gap: 8, marginBottom: 20, alignItems: "center" }}>
                    <span className="tag" style={{
                      background: t.severity === "CRITICAL" ? "var(--danger-dim)" : "var(--warning-dim)",
                      color:      t.severity === "CRITICAL" ? "var(--danger)"     : "var(--warning)",
                      border:     `1px solid ${t.severity === "CRITICAL" ? "rgba(255,59,59,0.2)" : "rgba(255,184,0,0.2)"}`,
                    }}>
                      {t.severity}
                    </span>
                    <span className="mono-label" style={{ fontSize: 7.5 }}>RULE: {t.rule}</span>
                    <span className="mono-label" style={{ fontSize: 7.5, marginLeft: "auto" }}>
                      {t.incidents} INCIDENTS
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily:   "var(--mono)",
                    fontSize:     18,
                    fontWeight:   700,
                    color:        "var(--text)",
                    marginBottom: 14,
                  }}>
                    {t.title}
                  </h3>

                  {/* Description */}
                  <p style={{
                    fontFamily:   "var(--sans)",
                    fontSize:     13,
                    color:        "var(--text-muted)",
                    lineHeight:   1.75,
                    marginBottom: 28,
                  }}>
                    {t.description}
                  </p>

                  {/* Vectors */}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
                    {t.vectors.map(v => (
                      <span key={v} className="tag" style={{
                        background:    "var(--surface2)",
                        color:         "var(--text-subtle)",
                        border:        "1px solid var(--border)",
                        letterSpacing: "0.06em",
                      }}>
                        {v}
                      </span>
                    ))}
                  </div>

                  {/* Stat row */}
                  <div style={{
                    display:      "flex",
                    gap:          28,
                    paddingTop:   20,
                    borderTop:    "1px solid var(--border)",
                  }}>
                    <div>
                      <div className="mono-label" style={{ marginBottom: 5, fontSize: 7.5 }}>AVG EXPOSURE</div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 15, color: "var(--danger)", fontWeight: 700 }}>{t.metric}</div>
                    </div>
                    <div>
                      <div className="mono-label" style={{ marginBottom: 5, fontSize: 7.5 }}>DETECTION</div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 15, color: "var(--accent)", fontWeight: 700 }}>{t.detection}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Divider />

        {/* ══════════════════════════════════════════════════════════════════
            FINAL CTA
        ══════════════════════════════════════════════════════════════════ */}
        <section style={{
          padding:    "180px 80px",
          borderTop:  "1px solid var(--border)",
          textAlign:  "center",
          position:   "relative",
          overflow:   "hidden",
        }}>
          {/* Grid bg */}
          <div
            className="grid-bg"
            style={{
              position:                 "absolute",
              inset:                    0,
              WebkitMaskImage:          "radial-gradient(ellipse 70% 60% at 50% 50%, black 0%, transparent 100%)",
              maskImage:                "radial-gradient(ellipse 70% 60% at 50% 50%, black 0%, transparent 100%)",
              opacity:                  0.6,
            }}
          />

          {/* Accent glow blob */}
          <div style={{
            position:   "absolute",
            top:        "50%",
            left:       "50%",
            transform:  "translate(-50%, -50%)",
            width:      480,
            height:     480,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,255,148,0.04) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <Reveal>
              {/* Status badge */}
              <div style={{
                display:        "inline-flex",
                alignItems:     "center",
                gap:            10,
                marginBottom:   40,
                padding:        "7px 18px",
                border:         "1px solid rgba(255,59,59,0.3)",
                background:     "rgba(255,59,59,0.05)",
              }}>
                <PulseDot color="var(--danger)" size={5} />
                <span className="mono-label" style={{ color: "var(--danger)" }}>ATTACK WINDOW: OPEN — PROTOCOLS BEING PROBED NOW</span>
              </div>

              {/* Headline */}
              <h2 style={{
                fontFamily:    "var(--mono)",
                fontSize:      "clamp(32px, 4.5vw, 54px)",
                fontWeight:    700,
                color:         "var(--text)",
                lineHeight:    1.05,
                marginBottom:  24,
                letterSpacing: "-0.01em",
              }}>
                Protect your protocol<br />
                <span style={{ color: "var(--accent)" }}>before attackers</span> test it.
              </h2>

              {/* Sub */}
              <p style={{
                fontFamily:    "var(--sans)",
                fontSize:      15,
                color:         "var(--text-muted)",
                lineHeight:    1.78,
                marginBottom:  56,
                maxWidth:      480,
                marginLeft:    "auto",
                marginRight:   "auto",
              }}>
                Every high-value protocol is probed. Most exploits are entirely predictable.
                The only variable is whether detection happens before or after the drain completes.
              </p>

              {/* CTA buttons */}
              <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 56 }}>
                <button className="btn-primary" style={{ padding: "15px 36px", fontSize: 13 }}>
                  REQUEST ACCESS <ArrowRight size={15} />
                </button>
                <button className="btn-ghost" style={{ padding: "15px 36px", fontSize: 13 }}>
                  READ ARCHITECTURE <ExternalLink size={13} />
                </button>
              </div>

              {/* Stats row */}
              <div style={{
                display:         "inline-flex",
                gap:             0,
                border:          "1px solid var(--border)",
                background:      "var(--surface)",
              }}>
                {[
                  { v: "47",     l: "Protocols Monitored" },
                  { v: "$4.8B",  l: "TVL Protected"       },
                  { v: "99.97%", l: "System Uptime"       },
                  { v: "312ms",  l: "Avg Detection"       },
                ].map((s, i, arr) => (
                  <div key={s.l} style={{
                    padding:     "20px 36px",
                    borderRight: i < arr.length - 1 ? "1px solid var(--border)" : "none",
                  }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{s.v}</div>
                    <div className="mono-label">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            FOOTER
        ══════════════════════════════════════════════════════════════════ */}
        <footer style={{
          borderTop: "1px solid var(--border)",
          padding:   "28px 80px",
          display:   "flex",
          justifyContent: "space-between",
          alignItems:     "center",
          background:     "var(--surface)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Shield size={13} style={{ color: "var(--accent)" }} />
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
              SENTINELGUARD
            </span>
          </div>
          <span className="mono-label">AUTONOMOUS SOLANA DEFENSE — ALL SYSTEMS OPERATIONAL</span>
          <span className="mono-label">© {new Date().getFullYear()}</span>
        </footer>

      </div>
    </>
  );
}