"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** "I turn data into ___" with the last word changing every couple of seconds */
export function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <p className="rotator">
      I turn data into{" "}
      <span className="word" aria-live="polite">
        <span key={i}>{words[i]}</span>
      </span>
    </p>
  );
}

/** Portrait that tilts toward the pointer, with a soft light glare and a live Makati clock */
export function TiltPortrait({ name, city, timeZone }: { name: string; city: string; timeZone: string }) {
  const card = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-PH", { hour: "numeric", minute: "2-digit", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, [timeZone]);

  const onMove = (e: React.PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (card.current) card.current.style.transform = "";
  };

  return (
    <figure className="portrait" onPointerMove={onMove} onPointerLeave={onLeave} style={{ margin: 0 }}>
      <div className="portrait-card" ref={card}>
        <Image src="/yssa-portrait-v2.webp" alt={`Portrait of ${name}`} width={783} height={961} priority sizes="(max-width: 900px) 340px, 360px" />
        <span className="portrait-glare" aria-hidden="true" />
      </div>
      <figcaption className="portrait-meta">
        <span>
          <span className="live-dot" aria-hidden="true" />
          Based in <strong>{city}</strong>
        </span>
        <span>{time ? <><strong>{time}</strong> there now</> : "\u00a0"}</span>
      </figcaption>
    </figure>
  );
}

/** Big number that counts up when it scrolls into view */
export function CountUp({ value, suffix }: { value: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const node = el.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={el} className="impact-num">
      <span className="sr-only">{`${value}${suffix ?? ""}`}</span>
      <span aria-hidden="true">
        {n}
        {suffix && <em>{suffix}</em>}
      </span>
    </span>
  );
}

/** Copy the email address with a short confirmation */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {state === "copied" ? "Copied" : state === "failed" ? "Couldn’t copy" : "Copy email"}
    </button>
  );
}
