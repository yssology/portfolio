"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Hand-drawn chibi sticker of Yssa. She bobs, blinks and her hair sways on her own,
// her eyes and head follow the pointer, and she waves (with hearts) on load and on tap.

const SKIN = "#fbe0cf";
const SKIN_SHADE = "#f0c4ad";
const SHIRT = "#1f1a1d";
const OUT = "#3a2622"; // outline colour
const OW = 3.5; // outline width

export default function Avatar() {
  const wrap = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [waving, setWaving] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number }[]>([]);

  const wave = useCallback(() => {
    setWaving(false);
    requestAnimationFrame(() => setWaving(true));
    const now = Date.now();
    const burst = Array.from({ length: 6 }, (_, i) => ({ id: now + i, left: 20 + Math.random() * 60, delay: i * 0.08 }));
    setHearts((h) => [...h, ...burst]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id < now)), 1800);
  }, []);

  // Wave hello once when she first appears
  useEffect(() => {
    const t = setTimeout(() => setWaving(true), 600);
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
        const cy = r.top + r.height * 0.45;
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

  const eyeShift = `translate(${(look.x * 4).toFixed(2)} ${(look.y * 3).toFixed(2)})`;
  const headTilt = { transform: `rotate(${(look.x * 4).toFixed(2)}deg)` };

  const eye = (cx: number) => (
    <g className="eye">
      <ellipse cx={cx} cy="166" rx="19" ry="22" fill="#2b1d1f" stroke={OUT} strokeWidth={OW} />
      <ellipse cx={cx} cy="174" rx="12" ry="11" fill="#6e5048" />
      <circle cx={cx + 6} cy="157" r="7" fill="#fff" />
      <circle cx={cx - 6} cy="178" r="3.2" fill="#fff" />
    </g>
  );

  return (
    <button ref={wrap} type="button" className="me" onClick={wave} aria-label="Chibi sticker of Yssa waving. Tap to make her wave.">
      <span className="me-bubble" aria-hidden="true">Hi! Tap me</span>
      <svg viewBox="0 0 300 340" className={waving ? "me-svg waving" : "me-svg"} onAnimationEnd={(e) => { if ((e.target as Element).classList.contains("wave-arm")) setWaving(false); }} aria-hidden="true">
        <defs>
          <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#241a1c" />
            <stop offset="0.62" stopColor="#3b2723" />
            <stop offset="1" stopColor="#a8693f" />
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
        <circle cx="150" cy="170" r="126" fill="var(--petal)" />

        <g className="bob">
          <g filter="url(#sticker)">
            {/* Back hair with choppy ends */}
            <g className="hair-back">
              <path d="M150 54 C94 54 62 94 62 150 C62 196 64 240 68 284 L88 292 L98 278 L110 290 L120 272 L180 272 L190 290 L202 278 L212 292 L232 284 C236 240 238 196 238 150 C238 94 206 54 150 54 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            </g>

            {/* Neck and black polo (bust) */}
            <path d="M136 210 L136 246 L150 262 L164 246 L164 210 Z" fill={SKIN} stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            <path d="M137 216 Q150 230 163 216 L163 212 L137 212 Z" fill={SKIN_SHADE} />
            <path d="M80 322 C76 292 84 270 108 260 C120 254 132 250 138 248 L150 262 L162 248 C168 250 180 254 192 260 C216 270 224 292 220 322 C190 332 110 332 80 322 Z" fill={SHIRT} stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            <path d="M140 244 Q150 258 160 244" fill="none" stroke="#e4e3ec" strokeWidth="1.6" />
            <path d="M150 255 l2 4 4.4 .5 -3.2 3 .9 4.4 -4.1-2.2 -4.1 2.2 .9-4.4 -3.2-3 4.4-.5Z" fill="#f1f0f7" stroke="#a9a7b8" strokeWidth=".6" />
            <path d="M136 246 C140 252 145 258 150 264 L139 274 L122 258 Z" fill="#2c2529" stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M164 246 C160 252 155 258 150 264 L161 274 L178 258 Z" fill="#2c2529" stroke={OUT} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M145 270 L145 300 L155 300 L155 270" fill="none" stroke="#3d353a" strokeWidth="2" />
            <circle cx="150" cy="284" r="2.8" fill="#5d5459" />

            {/* Big head: face, hair, features tilt together */}
            <g className="head" style={headTilt}>
              <path d="M78 152 C78 102 110 78 150 78 C190 78 222 102 222 152 C222 198 192 224 150 226 C108 224 78 198 78 152 Z" fill={SKIN} stroke={OUT} strokeWidth={OW} />

              {/* brows */}
              <path d="M98 134 Q112 126 128 131" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
              <path d="M172 131 Q188 126 202 134" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />

              {/* big glossy eyes follow the pointer and blink */}
              <g transform={eyeShift}>
                {eye(116)}
                {eye(184)}
              </g>

              {/* round cheeks and open smile */}
              <ellipse cx="96" cy="198" rx="15" ry="11" fill="#f4a3a8" opacity=".8" />
              <ellipse cx="204" cy="198" rx="15" ry="11" fill="#f4a3a8" opacity=".8" />
              <path d="M131 194 Q150 196 169 194 Q166 222 150 222 Q134 222 131 194 Z" fill="#8e2f3d" stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
              <path d="M138 212 Q150 204 162 212 Q158 220 150 220 Q142 220 138 212 Z" fill="#f28c9c" />
              <path d="M134 196 Q150 198 166 196 L164 201 Q150 203 136 201 Z" fill="#fff" />

              {/* centre-part hair framing the face, falling over the shoulders */}
              <path d="M150 60 C114 60 86 82 80 120 C76 150 78 196 74 236 C72 258 70 276 68 292 L84 298 L92 284 L102 296 L110 278 C106 252 102 228 102 200 C100 172 102 142 110 118 C118 96 134 80 150 72 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
              <path d="M150 60 C186 60 214 82 220 120 C224 150 222 196 226 236 C228 258 230 276 232 292 L216 298 L208 284 L198 296 L190 278 C194 252 198 228 198 200 C200 172 198 142 190 118 C182 96 166 80 150 72 Z" fill="url(#hairGrad)" stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
              <path d="M150 58 L150 74" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
              {/* hair shine */}
              <ellipse cx="94" cy="128" rx="4.5" ry="13" transform="rotate(14 94 128)" fill="#7a6467" opacity=".8" />
              <ellipse cx="206" cy="128" rx="4.5" ry="13" transform="rotate(-14 206 128)" fill="#7a6467" opacity=".8" />

              {/* ear with stud (her left) peeking out */}
              <path d="M200 176 C210 168 220 174 218 186 C216 196 206 198 200 192" fill={SKIN} stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
              <circle cx="210" cy="196" r="3" fill="#fff" stroke="#9e9cad" strokeWidth="1" />
            </g>

            {/* Waving hand in front (her right) */}
            <g className="wave-arm">
              <g stroke={OUT} strokeLinecap="round">
                <line x1="92" y1="306" x2="64" y2="254" strokeWidth="31" />
                <line x1="50" y1="230" x2="38" y2="203" strokeWidth="18" />
                <line x1="58" y1="226" x2="54" y2="196" strokeWidth="18" />
                <line x1="66" y1="228" x2="70" y2="199" strokeWidth="18" />
                <line x1="72" y1="236" x2="85" y2="214" strokeWidth="18" />
                <line x1="70" y1="248" x2="88" y2="246" strokeWidth="19" />
                <circle cx="60" cy="240" r="22" fill={OUT} strokeWidth="0" />
              </g>
              <g stroke={SKIN} strokeLinecap="round">
                <line x1="92" y1="306" x2="64" y2="254" strokeWidth="24" />
                <line x1="50" y1="230" x2="38" y2="203" strokeWidth="11" />
                <line x1="58" y1="226" x2="54" y2="196" strokeWidth="11" />
                <line x1="66" y1="228" x2="70" y2="199" strokeWidth="11" />
                <line x1="72" y1="236" x2="85" y2="214" strokeWidth="11" />
                <line x1="70" y1="248" x2="88" y2="246" strokeWidth="12" />
                <circle cx="60" cy="240" r="18.5" fill={SKIN} strokeWidth="0" />
              </g>
              <path d="M74 300 L98 290 L112 318 L88 330 Z" fill={SHIRT} stroke={OUT} strokeWidth={OW} strokeLinejoin="round" />
            </g>
          </g>

          {/* little motion marks while waving */}
          <g className="motion" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round">
            <path d="M22 214 Q16 228 22 242" />
            <path d="M10 220 Q4 232 10 246" />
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
