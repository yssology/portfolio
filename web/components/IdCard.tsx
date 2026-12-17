"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Hero picture: a lanyard ID card with Yssa's portrait. It swings in on load
// and sways gently toward the pointer. Decorative only, not a real company ID.

type Props = { name: string; nickname: string; role: string; location: string; tools: string[] };

// Decorative barcode bar widths
const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2];

export default function IdCard({ name, nickname, role, location, tools }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = wrap.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
        setTilt(Math.max(-1, Math.min(1, x)) * -4);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="idwrap" ref={wrap}>
      <svg className="lanyard" viewBox="0 0 200 150" aria-hidden="true">
        <path d="M40 0 L92 132" className="strap" />
        <path d="M160 0 L108 132" className="strap" />
        <path d="M40 0 L92 132" className="strap-dots" />
        <path d="M160 0 L108 132" className="strap-dots" />
      </svg>

      <div className="idswing" style={{ transform: `rotate(${tilt.toFixed(2)}deg)` }}>
        <div className="idcard">
          <span className="clip" aria-hidden="true" />
          <div className="idcard-top">
            <span className="slot" aria-hidden="true" />
            <p className="idcard-brand">Portfolio pass</p>
          </div>

          <div className="idcard-body">
            <div className="idphoto">
              <Image src="/yssa.webp" alt={`ID photo of ${name}`} width={900} height={951} priority sizes="(max-width: 640px) 60vw, 220px" />
            </div>
            <h2 className="idname">{name}</h2>
            <p className="idrole">{role}</p>

            <dl className="idmeta">
              <div>
                <dt>Goes by</dt>
                <dd>{nickname}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{location}</dd>
              </div>
            </dl>

            {tools.length > 0 && (
              <ul className="idtools" aria-label="Works with">
                {tools.slice(0, 3).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="idcard-foot" aria-hidden="true">
            <svg viewBox="0 0 120 28" className="barcode">
              {BARS.reduce<{ x: number; els: React.ReactNode[] }>(
                (acc, w, i) => {
                  if (i % 2 === 0) acc.els.push(<rect key={i} x={acc.x} y="0" width={w * 1.4} height="28" />);
                  acc.x += w * 1.4 + 1;
                  return acc;
                },
                { x: 0, els: [] },
              ).els}
            </svg>
            <span className="idno">{nickname.toUpperCase()}-2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}
