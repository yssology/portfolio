"use client";

import { useEffect, useRef, useState } from "react";

// Illustrative 24-hour price shape (not market data): low overnight,
// a morning rise, a midday solar dip and an evening peak.
const shape = (h: number) =>
  3.1 + 0.9 * Math.exp(-((h - 9) ** 2) / 6) - 0.7 * Math.exp(-((h - 13) ** 2) / 5) + 2.4 * Math.exp(-((h - 19) ** 2) / 4) - 0.5 * Math.exp(-((h - 3) ** 2) / 8);
const hours = Array.from({ length: 24 }, (_, h) => h);
const actual = hours.map((h) => shape(h) + 0.32 * Math.sin(h * 1.7) + 0.2 * Math.cos(h * 2.9));
const forecast = hours.map((h) => shape(h) + 0.08 * Math.sin(h * 0.9));

// Smooth path through points (Catmull-Rom to Bézier)
function smooth(pts: [number, number][]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function PriceRibbon() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w: W, h: H } = size;
  let chart = null;
  if (W > 0 && H > 0) {
    const narrow = W < 420;
    const padL = 22, padR = narrow ? 64 : 84, padT = 34, padB = 34;
    const all = [...actual, ...forecast];
    const lo = Math.min(...all) - 0.4, hi = Math.max(...all) + 0.3;
    const x = (h: number) => padL + ((W - padL - padR) * h) / 23;
    const y = (v: number) => padT + (H - padT - padB) * (1 - (v - lo) / (hi - lo));
    const fPts = forecast.map((v, i) => [x(i), y(v)] as [number, number]);
    const aPts = actual.map((v, i) => [x(i), y(v)] as [number, number]);
    const fPath = smooth(fPts);
    const area = `${fPath} L${x(23)},${H - padB} L${x(0)},${H - padB} Z`;
    const pk = forecast.indexOf(Math.max(...forecast));
    const ticks = hours.filter((h) => h % (narrow ? 6 : 3) === 0);

    chart = (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative 24-hour electricity price curve. The forecast tracks the actual price: low overnight, a midday dip and a peak in the early evening.">
        <defs>
          <linearGradient id="ribbonFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--rose)" stopOpacity="0.32" />
            <stop offset="1" stopColor="var(--rose)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((h) => (
          <text key={h} x={x(h)} y={H - 10} textAnchor="middle" className="tick">
            {String(h).padStart(2, "0")}:00
          </text>
        ))}
        <path d={area} fill="url(#ribbonFill)" className="ribbon-area" />
        <path d={smooth(aPts)} fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeDasharray="1 6" strokeLinecap="round" />
        <path d={fPath} fill="none" stroke="var(--rose)" strokeWidth="5" strokeLinecap="round" pathLength={1} className="ribbon" />
        <g transform={`translate(${x(pk)} ${y(forecast[pk]) - 4})`} className="peak">
          <path d="M0 6s-9-5.5-11.5-11.2C-13.3-9.4-10.8-14-6.4-14c2.6 0 4.4 1.4 6.4 3.8 2-2.4 3.8-3.8 6.4-3.8 4.4 0 6.9 4.6 5 8.8C9 0.5 0 6 0 6Z" fill="var(--rose)" stroke="#fff" strokeWidth="2" />
        </g>
        <text x={x(pk) - 18} y={y(forecast[pk]) - 6} textAnchor="end" className="ann">evening peak</text>
        <text x={x(23) + 10} y={y(forecast[23]) + 5} className="lab strong">Forecast</text>
        <text x={x(23) + 10} y={y(actual[23]) + (actual[23] > forecast[23] ? -14 : 22)} className="lab">Actual</text>
      </svg>
    );
  }

  return (
    <div ref={box} className="ribbon-box">
      {chart}
    </div>
  );
}
