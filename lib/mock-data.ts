export type ProtocolStatus = "LIVE" | "AT RISK" | "PAUSED";
export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type PauseState = "PAUSE SUBMITTED" | "CONFIRMED";

export type Protocol = {
  id: string;
  name: string;
  programId: string;
  tvl: string;
  status: ProtocolStatus;
  sparkline: { value: number; slot: number }[];
  ruleCounts: {
    flashLoanDrain: number;
    tvlVelocity: number;
    bridgeSpike: number;
  };
};

export type AlertItem = {
  id: string;
  protocolId: string;
  protocolName: string;
  severity: Severity;
  pattern: string;
  amountAtRisk: string;
  slot: number;
  signature: string;
  pauseState: PauseState;
  source: string;
  timestamp: string;
  recent: boolean;
};

export type PauseTransaction = {
  id: string;
  signature: string;
  label: string;
};

export const dashboardStats = {
  slot: "281,448,223",
  tvl: "$118.4M",
  watcherPubkey: "9xK4...7mQ2",
};

export const protocols: Protocol[] = [
  {
    id: "MTRX-01",
    name: "Matrix Vaults",
    programId: "8jK4...mXv9",
    tvl: "$41.2M",
    status: "LIVE",
    sparkline: [
      { slot: 1, value: 64 },
      { slot: 2, value: 68 },
      { slot: 3, value: 66 },
      { slot: 4, value: 72 },
      { slot: 5, value: 71 },
      { slot: 6, value: 75 },
      { slot: 7, value: 79 },
      { slot: 8, value: 82 },
    ],
    ruleCounts: {
      flashLoanDrain: 0,
      tvlVelocity: 2,
      bridgeSpike: 0,
    },
  },
  {
    id: "ALFA-77",
    name: "Alpha Routing",
    programId: "Gd81...Pq4N",
    tvl: "$28.9M",
    status: "AT RISK",
    sparkline: [
      { slot: 1, value: 82 },
      { slot: 2, value: 84 },
      { slot: 3, value: 80 },
      { slot: 4, value: 77 },
      { slot: 5, value: 71 },
      { slot: 6, value: 68 },
      { slot: 7, value: 62 },
      { slot: 8, value: 59 },
    ],
    ruleCounts: {
      flashLoanDrain: 3,
      tvlVelocity: 7,
      bridgeSpike: 1,
    },
  },
  {
    id: "BRDG-12",
    name: "Bridge Nexus",
    programId: "Jc33...wA1t",
    tvl: "$19.7M",
    status: "PAUSED",
    sparkline: [
      { slot: 1, value: 77 },
      { slot: 2, value: 77 },
      { slot: 3, value: 76 },
      { slot: 4, value: 74 },
      { slot: 5, value: 58 },
      { slot: 6, value: 44 },
      { slot: 7, value: 31 },
      { slot: 8, value: 28 },
    ],
    ruleCounts: {
      flashLoanDrain: 6,
      tvlVelocity: 4,
      bridgeSpike: 9,
    },
  },
  {
    id: "LQDX-04",
    name: "Liquidex Pools",
    programId: "Qm72...dT8K",
    tvl: "$15.6M",
    status: "LIVE",
    sparkline: [
      { slot: 1, value: 52 },
      { slot: 2, value: 54 },
      { slot: 3, value: 56 },
      { slot: 4, value: 57 },
      { slot: 5, value: 59 },
      { slot: 6, value: 61 },
      { slot: 7, value: 63 },
      { slot: 8, value: 65 },
    ],
    ruleCounts: {
      flashLoanDrain: 0,
      tvlVelocity: 1,
      bridgeSpike: 0,
    },
  },
  {
    id: "VRTX-99",
    name: "Vertex Margin",
    programId: "Xe99...nB7U",
    tvl: "$13.0M",
    status: "AT RISK",
    sparkline: [
      { slot: 1, value: 71 },
      { slot: 2, value: 72 },
      { slot: 3, value: 74 },
      { slot: 4, value: 70 },
      { slot: 5, value: 67 },
      { slot: 6, value: 63 },
      { slot: 7, value: 61 },
      { slot: 8, value: 57 },
    ],
    ruleCounts: {
      flashLoanDrain: 2,
      tvlVelocity: 3,
      bridgeSpike: 1,
    },
  },
];

export const seedAlerts: AlertItem[] = [
  {
    id: "alert-001",
    protocolId: "ALFA-77",
    protocolName: "Alpha Routing",
    severity: "CRITICAL",
    pattern: "Flash Loan Drain",
    amountAtRisk: "$6.3M",
    slot: 281448219,
    signature: "2vcQ...mD8p",
    pauseState: "CONFIRMED",
    source: "Watcher-09",
    timestamp: "12s ago",
    recent: false,
  },
  {
    id: "alert-002",
    protocolId: "BRDG-12",
    protocolName: "Bridge Nexus",
    severity: "CRITICAL",
    pattern: "Bridge Liquidity Spike",
    amountAtRisk: "$11.4M",
    slot: 281448204,
    signature: "8ddW...xU2n",
    pauseState: "CONFIRMED",
    source: "Watcher-03",
    timestamp: "27s ago",
    recent: false,
  },
  {
    id: "alert-003",
    protocolId: "VRTX-99",
    protocolName: "Vertex Margin",
    severity: "HIGH",
    pattern: "TVL Velocity Divergence",
    amountAtRisk: "$2.1M",
    slot: 281448198,
    signature: "4Mxp...jR4a",
    pauseState: "PAUSE SUBMITTED",
    source: "Watcher-12",
    timestamp: "41s ago",
    recent: false,
  },
  {
    id: "alert-004",
    protocolId: "MTRX-01",
    protocolName: "Matrix Vaults",
    severity: "LOW",
    pattern: "Vault Balance Drift",
    amountAtRisk: "$410K",
    slot: 281448191,
    signature: "9Jsf...kP1z",
    pauseState: "PAUSE SUBMITTED",
    source: "Watcher-04",
    timestamp: "1m ago",
    recent: false,
  },
  {
    id: "alert-005",
    protocolId: "LQDX-04",
    protocolName: "Liquidex Pools",
    severity: "MEDIUM",
    pattern: "Cross-Pool Outflow Burst",
    amountAtRisk: "$890K",
    slot: 281448180,
    signature: "3hgW...uS9q",
    pauseState: "PAUSE SUBMITTED",
    source: "Watcher-02",
    timestamp: "2m ago",
    recent: false,
  },
];

export const pauseTransactions: PauseTransaction[] = [
  {
    id: "ptx-1",
    signature: "2vcQ4X...mD8p",
    label: "ALFA-77 Pause",
  },
  {
    id: "ptx-2",
    signature: "8ddW9L...xU2n",
    label: "BRDG-12 Pause",
  },
  {
    id: "ptx-3",
    signature: "4Mxp2A...jR4a",
    label: "VRTX-99 Guard",
  },
  {
    id: "ptx-4",
    signature: "7LfT1Q...vN5x",
    label: "MTRX-01 Probe",
  },
];
