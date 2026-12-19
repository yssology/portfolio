// Small, formal illustrations for the Selected work cards: hairline axes, grey for context,
// the accent colour only for what matters. All are illustrative, not real data.

export type VisualKind = "lookalike" | "themes" | "pillars" | "forecast" | "trading" | "plantmap" | "tracker";

const W = 400;
const H = 170;

// Four muted theme tones that work in light and dark mode
const TONES = ["var(--accent)", "var(--tone-2)", "var(--tone-3)", "var(--tone-4)"];

function Themes() {
  // Rows are doctors, columns quarters; each cell is that doctor's top theme that quarter
  const rows = [
    [0, 0, 1, 1],
    [2, 2, 2, 3],
    [1, 0, 0, 0],
    [3, 3, 1, 1],
    [0, 2, 2, 2],
  ];
  const x0 = 70;
  const cw = 64;
  const ch = 18;
  const gap = 4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative grid: five doctors across four quarters, each cell shaded by the medical theme that doctor engaged with most that quarter.">
      {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
        <text key={q} x={x0 + i * (cw + gap) + cw / 2} y="16" textAnchor="middle" className="wv-label">{q}</text>
      ))}
      {rows.map((r, y) => (
        <g key={y}>
          <text x={x0 - 12} y={34 + y * (ch + gap) + ch / 2 + 4} textAnchor="end" className="wv-label">HCP {y + 1}</text>
          {r.map((t, i) => (
            <rect key={i} x={x0 + i * (cw + gap)} y={26 + y * (ch + gap)} width={cw} height={ch} rx="2" fill={TONES[t]} />
          ))}
        </g>
      ))}
      {["Theme A", "Theme B", "Theme C", "Theme D"].map((t, i) => (
        <g key={t} transform={`translate(${x0 + i * 72} 152)`}>
          <rect width="8" height="8" y="-7" rx="1.5" fill={TONES[i]} />
          <text x="13" className="wv-label">{t}</text>
        </g>
      ))}
    </svg>
  );
}

function Pillars() {
  const bars = [0.82, 0.64, 0.9, 0.48];
  const x0 = 96;
  const bw = 270;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative bar chart: four campaign pillar scores and the integrated score that combines them.">
      {bars.map((v, i) => (
        <g key={i} transform={`translate(0 ${14 + i * 28})`}>
          <text x={x0 - 12} y="10" textAnchor="end" className="wv-label">Pillar {i + 1}</text>
          <rect x={x0} y="2" width={bw} height="10" className="wv-track" />
          <rect x={x0} y="2" width={bw * v} height="10" className="wv-bar" />
        </g>
      ))}
      <line x1={x0 - 80} x2={x0 + bw} y1="128" y2="128" className="wv-axis" />
      <g transform="translate(0 138)">
        <text x={x0 - 12} y="10" textAnchor="end" className="wv-label strong">Integrated</text>
        <rect x={x0} y="2" width={bw} height="10" className="wv-track" />
        <rect x={x0} y="2" width={bw * 0.71} height="10" className="wv-accent" />
      </g>
      {[0, 0.5, 1].map((t) => (
        <line key={t} x1={x0 + bw * t} x2={x0 + bw * t} y1="10" y2="152" className="wv-grid" />
      ))}
    </svg>
  );
}

function Forecast() {
  const shape = (h: number) =>
    3.1 + 0.9 * Math.exp(-((h - 9) ** 2) / 6) - 0.7 * Math.exp(-((h - 13) ** 2) / 5) + 2.4 * Math.exp(-((h - 19) ** 2) / 4) - 0.5 * Math.exp(-((h - 3) ** 2) / 8);
  const hrs = Array.from({ length: 24 }, (_, h) => h);
  const act = hrs.map((h) => shape(h) + 0.32 * Math.sin(h * 1.7) + 0.2 * Math.cos(h * 2.9));
  const fc = hrs.map((h) => shape(h) + 0.08 * Math.sin(h * 0.9));
  const x = (h: number) => 34 + (h / 23) * 352;
  const y = (v: number) => 138 - ((v - 1.8) / 4.6) * 112;
  const line = (a: number[]) => a.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative 24-hour electricity price chart: a forecast line closely tracking the actual price, low overnight with an evening peak.">
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="34" x2="386" y1={26 + i * 37.3} y2={26 + i * 37.3} className="wv-grid" />
      ))}
      <line x1="34" x2="386" y1="138" y2="138" className="wv-axis" />
      <path d={line(act)} fill="none" className="wv-line-muted" />
      <path d={line(fc)} fill="none" className="wv-line-accent" />
      {[0, 6, 12, 18, 23].map((h) => (
        <text key={h} x={x(h)} y="156" textAnchor={h === 0 ? "start" : h === 23 ? "end" : "middle"} className="wv-label">{String(h).padStart(2, "0")}:00</text>
      ))}
      <g transform="translate(34 12)">
        <line x1="0" x2="16" y1="-3" y2="-3" className="wv-line-accent" />
        <text x="22" className="wv-label">Forecast</text>
        <line x1="88" x2="104" y1="-3" y2="-3" className="wv-line-muted" />
        <text x="110" className="wv-label">Actual</text>
      </g>
    </svg>
  );
}

function Trading() {
  const vals = Array.from({ length: 24 }, (_, i) => 0.35 + 0.28 * Math.sin(i / 3) + 0.3 * Math.exp(-((i - 18) ** 2) / 6));
  const now = 17;
  const x0 = 34;
  const bw = 352 / 24;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative live trading dashboard: two summary figures above hourly price bars, with the current hour highlighted.">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${x0 + i * 120} 6)`}>
          <rect width="108" height="34" rx="4" className="wv-frame" />
          <rect x="10" y="9" width="40" height="5" rx="1" className="wv-text" />
          <rect x="10" y="20" width={i === 0 ? 62 : 48} height="7" rx="1" className={i === 0 ? "wv-accent" : "wv-bar"} />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={x0} x2={x0 + 352} y1={58 + i * 30} y2={58 + i * 30} className="wv-grid" />
      ))}
      {vals.map((v, i) => (
        <rect key={i} x={x0 + i * bw + 2} y={140 - v * 80} width={bw - 4} height={v * 80} className={i === now ? "wv-accent" : i > now ? "wv-track" : "wv-bar"} />
      ))}
      <line x1={x0} x2={x0 + 352} y1="140" y2="140" className="wv-axis" />
      <text x={x0 + now * bw + bw / 2} y="158" textAnchor="middle" className="wv-label strong">Now</text>
      <text x={x0} y="158" className="wv-label">00:00</text>
      <text x={x0 + 352} y="158" textAnchor="end" className="wv-label">23:00</text>
    </svg>
  );
}

function PlantMap() {
  const pins = [
    { x: 96, y: 74, r: 5 },
    { x: 132, y: 104, r: 8 },
    { x: 72, y: 112, r: 4.5 },
    { x: 246, y: 66, r: 6 },
    { x: 280, y: 108, r: 9 },
    { x: 318, y: 82, r: 4.5 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative map of two islands with power plants sized by generation cost; one plant is selected with its details card.">
      <path d="M40 92 C36 60 70 40 110 44 C150 48 176 72 170 104 C164 132 124 146 90 140 C58 134 42 120 40 92 Z" className="wv-land" />
      <path d="M214 70 C220 44 262 34 300 40 C340 46 362 74 352 104 C342 134 296 146 258 136 C226 128 208 98 214 70 Z" className="wv-land" />
      {pins.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} className={i === 4 ? "wv-accent" : "wv-pin"} />
      ))}
      <line x1="288" y1="114" x2="312" y2="132" className="wv-axis" />
      <g transform="translate(312 126)">
        <rect width="78" height="36" rx="4" className="wv-frame" />
        <rect x="9" y="9" width="44" height="5" rx="1" className="wv-text" />
        <rect x="9" y="20" width="58" height="6" rx="1" className="wv-accent" />
      </g>
      <g transform="translate(40 160)">
        {[4.5, 7, 9.5].map((r, i) => (
          <circle key={r} cx={i * 22} cy="-4" r={r} className="wv-pin" />
        ))}
        <text x="70" className="wv-label">Generation cost</text>
      </g>
    </svg>
  );
}

function Tracker() {
  const rows = [
    { done: true, w: 150 },
    { done: true, w: 118 },
    { done: false, w: 164 },
    { done: false, w: 96 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative task tracker with two tasks completed, beside a run log showing an automated report finished.">
      {rows.map((r, i) => (
        <g key={i} transform={`translate(24 ${22 + i * 32})`}>
          <rect width="14" height="14" rx="2" className={r.done ? "wv-accent" : "wv-box"} />
          {r.done && <path d="M3.5 7.5 L6 10 L10.5 4.5" fill="none" stroke="var(--bg)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="26" y="4" width={r.w} height="6" rx="1" className="wv-text" opacity={r.done ? 0.45 : 1} />
          <line x1="0" x2="196" y1="24" y2="24" className="wv-grid" />
        </g>
      ))}
      <g transform="translate(240 18)">
        <rect width="146" height="124" rx="4" className="wv-frame" />
        <text x="12" y="20" className="wv-label strong">Run log</text>
        <line x1="0" x2="146" y1="30" y2="30" className="wv-grid" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(12 ${48 + i * 22})`}>
            <circle cx="3" cy="-3" r="3" className={i === 2 ? "wv-accent" : "wv-pin"} />
            <rect x="12" y="-6" width={[84, 70, 92][i]} height="5" rx="1" className="wv-text" />
          </g>
        ))}
        <text x="12" y="114" className="wv-label">Report sent</text>
      </g>
    </svg>
  );
}

export default function WorkVisual({ kind }: { kind: Exclude<VisualKind, "lookalike"> }) {
  const body = { themes: <Themes />, pillars: <Pillars />, forecast: <Forecast />, trading: <Trading />, plantmap: <PlantMap />, tracker: <Tracker /> }[kind];
  return <figure className="work-visual">{body}</figure>;
}
