// Small illustrations for the Selected work cards. All are illustrative, not real data.

export type VisualKind = "lookalike" | "themes" | "pillars" | "forecast" | "trading" | "plantmap" | "tracker";

const THEME = ["var(--rose)", "#8f73d9", "#e3a92f", "#f0845a"];

function Themes() {
  // Each row is a doctor; each cell their top content theme that quarter
  const rows = [
    [0, 0, 1, 1],
    [2, 2, 2, 3],
    [1, 0, 0, 0],
    [3, 3, 1, 1],
    [0, 2, 2, 2],
  ];
  const qx = (i: number) => 92 + i * 72;
  return (
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative grid: five doctors across four quarters, each cell coloured by the medical theme that doctor engaged with most that quarter.">
      {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
        <text key={q} x={qx(i) + 30} y="18" textAnchor="middle" className="wv-label">{q}</text>
      ))}
      {rows.map((r, y) => (
        <g key={y} transform={`translate(0 ${30 + y * 27})`}>
          <circle cx="44" cy="7" r="6" className="wv-ink" />
          <path d="M33 24 C33 16 38 13 44 13 C50 13 55 16 55 24 Z" className="wv-ink" />
          {r.map((t, i) => (
            <rect key={i} x={qx(i)} y="1" width="60" height="21" rx="7" fill={THEME[t]} opacity={i === 3 ? 1 : 0.55} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Pillars() {
  const bars = [0.82, 0.64, 0.9, 0.48];
  const C = 2 * Math.PI * 34;
  let acc = 0;
  return (
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative dashboard: four campaign pillar bars combining into one integrated score ring.">
      {bars.map((v, i) => (
        <g key={i} transform={`translate(24 ${26 + i * 34})`}>
          <rect width="200" height="18" rx="9" className="wv-track" />
          <rect width={200 * v} height="18" rx="9" fill={THEME[i]} />
        </g>
      ))}
      <path d="M236 85 L276 85" className="wv-rule" strokeDasharray="4 5" />
      <g transform="translate(326 85) rotate(-90)">
        <circle r="34" fill="none" className="wv-trackstroke" strokeWidth="14" />
        {bars.map((v, i) => {
          const len = (v / bars.reduce((a, b) => a + b, 0)) * C * 0.86;
          const seg = <circle key={i} r="34" fill="none" stroke={THEME[i]} strokeWidth="14" strokeDasharray={`${len - 3} ${C}`} strokeDashoffset={-acc} />;
          acc += len;
          return seg;
        })}
      </g>
      <path d="M0 6s-9-5.5-11.5-11.2C-13.3-9.4-10.8-14-6.4-14c2.6 0 4.4 1.4 6.4 3.8 2-2.4 3.8-3.8 6.4-3.8 4.4 0 6.9 4.6 5 8.8C9 0.5 0 6 0 6Z" transform="translate(326 91)" fill="var(--rose)" />
      <text x="326" y="148" textAnchor="middle" className="wv-label">one view</text>
    </svg>
  );
}

function Forecast() {
  const shape = (h: number) =>
    3.1 + 0.9 * Math.exp(-((h - 9) ** 2) / 6) - 0.7 * Math.exp(-((h - 13) ** 2) / 5) + 2.4 * Math.exp(-((h - 19) ** 2) / 4) - 0.5 * Math.exp(-((h - 3) ** 2) / 8);
  const hrs = Array.from({ length: 24 }, (_, h) => h);
  const act = hrs.map((h) => shape(h) + 0.32 * Math.sin(h * 1.7) + 0.2 * Math.cos(h * 2.9));
  const fc = hrs.map((h) => shape(h) + 0.08 * Math.sin(h * 0.9));
  const x = (h: number) => 20 + (h / 23) * 360;
  const y = (v: number) => 140 - ((v - 1.8) / 4.6) * 120;
  const line = (a: number[]) => a.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const pk = fc.indexOf(Math.max(...fc));
  return (
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative 24-hour electricity price curve with a forecast line tracking the actual price and an evening peak.">
      <path d={`${line(fc)} L${x(23)} 140 L${x(0)} 140 Z`} fill="var(--rose)" opacity=".14" />
      <path d={line(act)} fill="none" className="wv-dots" />
      <path d={line(fc)} fill="none" stroke="var(--rose)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M0 6s-9-5.5-11.5-11.2C-13.3-9.4-10.8-14-6.4-14c2.6 0 4.4 1.4 6.4 3.8 2-2.4 3.8-3.8 6.4-3.8 4.4 0 6.9 4.6 5 8.8C9 0.5 0 6 0 6Z" transform={`translate(${x(pk)} ${y(fc[pk]) - 2}) scale(.8)`} fill="var(--rose)" stroke="var(--paper)" strokeWidth="2" />
      {[0, 6, 12, 18].map((h) => (
        <text key={h} x={x(h)} y="162" textAnchor="middle" className="wv-label">{String(h).padStart(2, "0")}:00</text>
      ))}
      <text x={x(pk) - 16} y={y(fc[pk]) - 4} textAnchor="end" className="wv-ann">forecast</text>
    </svg>
  );
}

function Trading() {
  const vals = Array.from({ length: 18 }, (_, i) => 0.35 + 0.3 * Math.sin(i / 2.4) + 0.25 * Math.exp(-((i - 13) ** 2) / 5));
  const now = 13;
  return (
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative live trading dashboard with two summary tiles and hourly price bars, the current hour highlighted.">
      <rect x="10" y="8" width="380" height="154" rx="14" className="wv-window" />
      <path d="M10 34 L390 34" className="wv-rule" />
      {[0, 1, 2].map((i) => <circle key={i} cx={28 + i * 14} cy="21" r="4.5" fill={THEME[i]} />)}
      <rect x="300" y="15" width="74" height="12" rx="6" fill="var(--rose)" opacity=".85" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(26 ${48 + i * 54})`}>
          <rect width="96" height="44" rx="10" className="wv-tile" />
          <rect x="12" y="10" width="42" height="7" rx="3.5" className="wv-text" />
          <rect x="12" y="24" width="64" height="11" rx="5" fill={THEME[i]} />
        </g>
      ))}
      {vals.map((v, i) => (
        <rect key={i} x={140 + i * 13.4} y={150 - v * 100} width="9" height={v * 100} rx="3" fill={i === now ? "var(--rose)" : "var(--lilac-deep)"} />
      ))}
      <path d={`M${140 + now * 13.4 + 4.5} 44 L${140 + now * 13.4 + 4.5} 152`} stroke="var(--rose)" strokeWidth="1.5" strokeDasharray="3 4" />
      <text x={140 + now * 13.4 + 10} y="52" className="wv-ann">now</text>
    </svg>
  );
}

function PlantMap() {
  const pins = [
    { x: 96, y: 72, r: 7 },
    { x: 132, y: 104, r: 10 },
    { x: 70, y: 112, r: 6 },
    { x: 246, y: 64, r: 8 },
    { x: 280, y: 110, r: 11 },
    { x: 318, y: 82, r: 6 },
  ];
  return (
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative map of two islands with power plant pins sized by generation cost, one pin showing a pop-up card.">
      <path d="M40 92 C36 60 70 40 110 44 C150 48 176 72 170 104 C164 132 124 146 90 140 C58 134 42 120 40 92 Z" className="wv-land" />
      <path d="M214 70 C220 44 262 34 300 40 C340 46 362 74 352 104 C342 134 296 146 258 136 C226 128 208 98 214 70 Z" className="wv-land" />
      <path d="M170 104 Q194 96 214 92" className="wv-rule" strokeDasharray="3 5" />
      {pins.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={p.r} fill={i === 4 ? "var(--rose)" : "var(--paper)"} stroke="var(--rose)" strokeWidth="3" />
        </g>
      ))}
      <g transform="translate(296 116)">
        <path d="M-6 -4 L4 6 L-10 6 Z" className="wv-card" />
        <rect x="-14" y="6" width="92" height="44" rx="8" className="wv-card" />
        <rect x="-4" y="16" width="46" height="7" rx="3.5" className="wv-text" />
        <rect x="-4" y="30" width="66" height="7" rx="3.5" fill="var(--rose)" opacity=".7" />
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
    <svg viewBox="0 0 400 170" role="img" aria-label="Illustrative task tracker with two tasks checked off, next to a script that has just finished running.">
      {rows.map((r, i) => (
        <g key={i} transform={`translate(20 ${18 + i * 36})`}>
          <rect width="24" height="24" rx="7" fill={r.done ? "var(--rose)" : "var(--paper)"} stroke="var(--rose)" strokeWidth="2.5" />
          {r.done && <path d="M6 12 L11 17 L19 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="36" y="8" width={r.w} height="9" rx="4.5" className="wv-text" opacity={r.done ? 0.4 : 1} />
        </g>
      ))}
      <g transform="translate(240 30)">
        <rect width="146" height="112" rx="12" className="wv-term" />
        <text x="14" y="30" className="wv-code">{">"} run report</text>
        <rect x="14" y="44" width="96" height="7" rx="3.5" fill="#8f73d9" opacity=".8" />
        <rect x="14" y="60" width="70" height="7" rx="3.5" fill="#8f73d9" opacity=".8" />
        <text x="14" y="94" className="wv-code ok">done ♥</text>
      </g>
    </svg>
  );
}

export default function WorkVisual({ kind }: { kind: Exclude<VisualKind, "lookalike"> }) {
  const body = { themes: <Themes />, pillars: <Pillars />, forecast: <Forecast />, trading: <Trading />, plantmap: <PlantMap />, tracker: <Tracker /> }[kind];
  return <figure className="work-visual">{body}</figure>;
}
