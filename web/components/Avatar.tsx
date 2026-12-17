"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Hand-drawn chibi sticker of Yssa. She bobs, blinks and her hair sways on her own,
// her eyes and head follow the pointer, and she does a happy hop (with hearts) on load and on tap.

const SKIN = "#fde5d6";
const SKIN_SHADE = "#f3c9b4";
const BLAZER = "#2f2838";
const LAPEL = "#3c3447";
const BLOUSE = "#fbf8fa";
const OUT = "#3b2623"; // outline colour
const OW = 3.5; // outline width
const SHINE = "#6e5a5c";

export default function Avatar() {
  const wrap = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [happy, setHappy] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number }[]>([]);

  const cheer = useCallback(() => {
    setHappy(false);
    requestAnimationFrame(() => setHappy(true));
    const now = Date.now();
    const burst = Array.from({ length: 6 }, (_, i) => ({ id: now + i, left: 20 + Math.random() * 60, delay: i * 0.08 }));
    setHearts((h) => [...h, ...burst]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id < now)), 1800);
  }, []);

  // Hop hello once when she first appears
  useEffect(() => {
    const t = setTimeout(() => setHappy(true), 600);
    return () => clearTimeout(t);
  }, []);

  // Eyes and head follow the pointer
  useEffect(() => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = wrap.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.5;
        const clamp = (v: number) => Math.max(-1, Math.min(1, v));
        setLook({ x: clamp((e.clientX - cx) / (window.innerWidth / 2)), y: clamp((e.clientY - cy) / (window.innerHeight / 2)) });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const eyeShift = `translate(${(look.x * 3.5).toFixed(2)} ${(look.y * 2.5).toFixed(2)})`;
  const headTilt = { transform: `rotate(${(look.x * 4).toFixed(2)}deg)` };

  // Big round chibi eye: dark rim, large soft iris, two highlights, heavy upper lash
  const eye = (cx: number, flick: 1 | -1) => (
    <g className="eye">
      <ellipse cx={cx} cy="184" rx="17" ry="19" fill="#2a1d1e" />
      <ellipse cx={cx} cy="188" rx="12.5" ry="13.5" fill="#665452" />
      <ellipse cx={cx} cy="189" rx="6" ry="7" fill="#2a1d1e" />
      <circle cx={cx - 5} cy="179" r="6" fill="#fff" />
      <circle cx={cx + 6} cy="194" r="2.6" fill="#fff" />
      <path d={`M${cx - 19} 180 Q${cx - 16} 163 ${cx} 164 Q${cx + 16} 163 ${cx + 19} 180`} fill="none" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${cx + 18 * flick} 172 l${5 * flick} -4`} stroke={OUT} strokeWidth="3" strokeLinecap="round" />
    </g>
  );

  return (
    <button ref={wrap} type="button" className="me" onClick={cheer} aria-label="Chibi sticker of Yssa. Tap her for hearts.">
      <span className="me-bubble" aria-hidden="true">Hi! Tap me</span>
      <svg viewBox="0 0 300 340" className={happy ? "me-svg happy" : "me-svg"} onAnimationEnd={(e) => { if ((e.target as Element).classList.contains("hop")) setHappy(false); }} aria-hidden="true">
        <defs>
          <linearGradient id="hairGrad" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="304">
            <stop offset="0" stopColor="#231a1c" />
            <stop offset="0.6" stopColor="#33221e" />
            <stop offset="0.78" stopColor="#5a3826" />
            <stop offset="1" stopColor="#a96b40" />
          </linearGradient>
          {/* White die-cut sticker border with a soft shadow */}
          <filter id="sticker" x="-15%" y="-15%" width="130%" height="130%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="8" result="grow" />
            <feGaussianBlur in="grow" stdDeviation="5" result="blur" />
            <feOffset in="blur" dx="0" dy="6" result="drop" />
            <feFlood floodColor="#3b1828" floodOpacity=".22" />
            <feComposite in2="drop" operator="in" result="shadow" />
            <feFlood floodColor="#ffffff" />
            <feComposite in2="grow" operator="in" result="edge" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="edge" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Backdrop sun */}
        <circle cx="150" cy="176" r="126" fill="var(--petal)" />

        <g className="bob">
          <g className="hop">
          <g filter="url(#sticker)">
            {/* Back hair: round volume, choppy ends at the shoulders */}
            <g className="hair-back">
              <path d="M150 50 C86 50 52 96 52 160 C52 210 56 250 60 290 L76 300 L86 284 L98 298 L108 280 L192 280 L202 298 L214 284 L224 300 L240 290 C244 250 248 210 248 160 C248 96 214 50 150 50 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            </g>

            {/* Neck and formal outfit: blazer over a white collared blouse */}
            <path d="M138 224 L138 254 L150 268 L162 254 L162 224 Z" fill={SKIN} stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            <path d="M139 232 Q150 244 161 232 L161 226 L139 226 Z" fill={SKIN_SHADE} />
            {/* blazer */}
            <path d="M84 324 C82 296 92 278 116 270 C126 266 134 262 140 258 L150 268 L160 258 C166 262 174 266 184 270 C208 278 218 296 216 324 C190 334 110 334 84 324 Z" fill={BLAZER} stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            {/* blouse showing in the V */}
            <path d="M130 258 L150 306 L170 258 Z" fill={BLOUSE} stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M150 276 L150 304" stroke="#d9d3dc" strokeWidth="1.6" />
            <circle cx="150" cy="286" r="2" fill="#cfc8d3" />
            {/* necklace over the blouse */}
            <path d="M142 256 Q150 266 158 256" fill="none" stroke="#b7b4c6" strokeWidth="1.6" />
            <path d="M150 264 l1.8 3.6 4 .5 -2.9 2.7 .8 4 -3.7-2 -3.7 2 .8-4 -2.9-2.7 4-.5Z" fill="#f1f0f7" stroke="#8d8aa0" strokeWidth=".8" />
            {/* blouse collar points */}
            <path d="M138 254 C141 260 145 265 150 270 L141 279 L127 264 Z" fill={BLOUSE} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M162 254 C159 260 155 265 150 270 L159 279 L173 264 Z" fill={BLOUSE} stroke={OUT} strokeWidth="2.6" strokeLinejoin="round" />
            {/* notched blazer lapels */}
            <path d="M124 266 L148 310 L138 312 L114 288 L121 280 L117 274 Z" fill={LAPEL} stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M176 266 L152 310 L162 312 L186 288 L179 280 L183 274 Z" fill={LAPEL} stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
            {/* rose pocket square and blazer button */}
            <path d="M180 296 L186 286 L190 294 L196 287 L198 297 Z" fill="var(--rose)" stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
            <path d="M176 297 L202 297" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="150" cy="318" r="3.6" fill="#6a6072" stroke={OUT} strokeWidth="1.5" />

            {/* Big head: face, hair, features tilt together */}
            <g className="head" style={headTilt}>
              {/* ears */}
              <ellipse cx="82" cy="192" rx="11" ry="14" fill={SKIN} stroke={OUT} strokeWidth="3" />
              <ellipse cx="218" cy="192" rx="11" ry="14" fill={SKIN} stroke={OUT} strokeWidth="3" />
              <path d="M86 186 Q80 192 86 200" fill="none" stroke={SKIN_SHADE} strokeWidth="3" strokeLinecap="round" />
              <path d="M214 186 Q220 192 214 200" fill="none" stroke={SKIN_SHADE} strokeWidth="3" strokeLinecap="round" />
              <circle cx="220" cy="207" r="3.2" fill="#fff" stroke="#9e9cad" strokeWidth="1.2" />

              {/* wide round face */}
              <path d="M84 176 C84 124 114 100 150 100 C186 100 216 124 216 176 C216 214 190 238 150 238 C110 238 84 214 84 176 Z" fill={SKIN} stroke={OUT} strokeWidth={OW} />

              {/* low-set glossy eyes follow the pointer and blink */}
              <g transform={eyeShift}>
                {eye(117, -1)}
                {eye(183, 1)}
              </g>

              {/* rosy cheeks and small open smile */}
              <ellipse cx="98" cy="210" rx="14" ry="10" fill="#f4a3a8" opacity=".75" />
              <ellipse cx="202" cy="210" rx="14" ry="10" fill="#f4a3a8" opacity=".75" />
              <path d="M136 206 Q150 209 164 206 Q162 228 150 228 Q138 228 136 206 Z" fill="#8a2c38" stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
              <path d="M141 220 Q150 213 159 220 Q156 226 150 226 Q144 226 141 220 Z" fill="#f28c9c" />
              <path d="M139 207.5 Q150 210 161 207.5 L159.5 211 Q150 213 140.5 211 Z" fill="#fff" />

              {/* side locks falling over the shoulders */}
              <path d="M90 150 C80 186 78 224 74 258 C72 274 70 288 68 300 L82 304 L90 290 L100 302 L106 284 C102 254 100 222 102 190 C102 174 100 160 96 150 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
              <path d="M210 150 C220 186 222 224 226 258 C228 274 230 288 232 300 L218 304 L210 290 L200 302 L194 284 C198 254 200 222 198 190 C198 174 200 160 204 150 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />

              {/* hair crown with centre part and chunky pointed clumps over the forehead */}
              <path d="M150 58 C112 56 80 76 70 114 C64 138 66 160 72 180 L82 158 L88 172 L96 150 L104 162 L114 144 L124 156 L132 138 L142 150 C145 126 148 104 150 86 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
              <path d="M150 58 C188 56 220 76 230 114 C236 138 234 160 228 180 L218 158 L212 172 L204 150 L196 162 L186 144 L176 156 L168 138 L158 150 C155 126 152 104 150 86 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
              <path d="M150 60 L150 86" stroke={OUT} strokeWidth="2.6" strokeLinecap="round" />
              {/* a little flyaway strand on top */}
              <path d="M146 58 C142 44 150 34 162 38" fill="none" stroke={OUT} strokeWidth="3.2" strokeLinecap="round" />
              {/* hair shine */}
              <ellipse cx="104" cy="96" rx="6" ry="13" transform="rotate(38 104 96)" fill={SHINE} />
              <ellipse cx="196" cy="96" rx="6" ry="13" transform="rotate(-38 196 96)" fill={SHINE} />
              <ellipse cx="128" cy="80" rx="4" ry="8" transform="rotate(60 128 80)" fill={SHINE} />
            </g>
          </g>
          </g>
        </g>
      </svg>
      {hearts.map((h) => (
        <span key={h.id} className="pop-heart" style={{ left: `${h.left}%`, animationDelay: `${h.delay}s` }} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 3.7 1.2 5.4 3.2 1.7-2 3.2-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21Z" fill="currentColor" /></svg>
        </span>
      ))}
    </button>
  );
}
