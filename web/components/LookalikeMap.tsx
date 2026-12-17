"use client";

import { useEffect, useRef, useState } from "react";

// Illustrative only, not real doctor data: a map of doctors where similar
// profiles sit close together. Pink hearts are current prescribers; ringed
// dots near them are the lookalikes the model would surface.

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = { x: number; y: number };
const centers: Pt[] = [
  { x: 0.3, y: 0.38 },
  { x: 0.72, y: 0.64 },
];
const R = 0.17; // similarity radius, in map units

const rand = rng(7);
const prescribers: Pt[] = centers.flatMap((c) =>
  Array.from({ length: 4 }, () => ({ x: c.x + (rand() - 0.5) * 0.09, y: c.y + (rand() - 0.5) * 0.09 })),
);
const others: Pt[] = Array.from({ length: 110 }, () => ({ x: 0.04 + rand() * 0.92, y: 0.06 + rand() * 0.88 }));
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const lookalikes = others
  .map((p) => ({ p, d: Math.min(...centers.map((c) => dist(p, c))) }))
  .filter(({ d }) => d < R && d > 0.045)
  .sort((a, b) => a.d - b.d)
  .map(({ p }) => p);
const background = others.filter((p) => !lookalikes.includes(p) && Math.min(...prescribers.map((q) => dist(p, q))) > 0.03);
const nearest = (p: Pt) => prescribers.reduce((best, q) => (dist(p, q) < dist(p, best) ? q : best));

const HEART = "M0 6s-9-5.5-11.5-11.2C-13.3-9.4-10.8-14-6.4-14c2.6 0 4.4 1.4 6.4 3.8 2-2.4 3.8-3.8 6.4-3.8 4.4 0 6.9 4.6 5 8.8C9 0.5 0 6 0 6Z";

export default function LookalikeMap() {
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
  let svg = null;
  if (W > 0 && H > 0) {
    const pad = 14;
    const X = (v: number) => pad + v * (W - pad * 2);
    const Y = (v: number) => pad + v * (H - pad * 2);
    const rr = R * Math.min(W - pad * 2, H - pad * 2) * 1.08;
    const narrow = W < 420;

    svg = (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative map of doctors. Pink hearts mark current prescribers of a molecule; nearby doctors with similar profiles are ringed as likely new prescribers, while the rest stay faded.">
        {centers.map((c, i) => (
          <circle key={i} cx={X(c.x)} cy={Y(c.y)} r={rr} className="lk-halo" />
        ))}
        {background.map((p, i) => (
          <circle key={i} cx={X(p.x)} cy={Y(p.y)} r={3.2} className="lk-dot" />
        ))}
        {lookalikes.map((p, i) => {
          const q = nearest(p);
          return <line key={i} x1={X(q.x)} y1={Y(q.y)} x2={X(p.x)} y2={Y(p.y)} className="lk-link" style={{ ["--d" as string]: `${0.6 + i * 0.12}s` }} />;
        })}
        {lookalikes.map((p, i) => (
          <circle key={i} cx={X(p.x)} cy={Y(p.y)} r={5.5} className="lk-new" style={{ ["--d" as string]: `${0.6 + i * 0.12}s` }} />
        ))}
        {prescribers.map((p, i) => (
          <path key={i} d={HEART} transform={`translate(${X(p.x)} ${Y(p.y) + 4}) scale(0.8)`} className="lk-rx" />
        ))}
        <text x={X(centers[0].x)} y={Y(centers[0].y) - rr - 10} textAnchor="middle" className="lk-ann">current prescribers</text>
        <text x={X(centers[1].x) + (narrow ? 0 : rr * 0.2)} y={Y(centers[1].y) + rr + 24} textAnchor="middle" className="lk-ann rose">likely new prescribers</text>
      </svg>
    );
  }

  return (
    <div ref={box} className="lk-box">
      {svg}
    </div>
  );
}
