import Image from "next/image";
import { Heart } from "./Ornaments";

// Hero picture: a taped polaroid of Yssa on grid paper, with hand-drawn notes pointing at it.
// The notes come from the profile content (up to three are shown).

// Arrow paths in the 540 x 584 drawing space of the hero picture
const ARROWS = [
  "M404 100 C410 130 398 150 376 160",
  "M402 360 C410 334 398 314 378 304",
  "M100 446 C86 420 94 400 114 390",
];

export default function Polaroid({ name, nickname, city, notes }: { name: string; nickname: string; city: string; notes: string[] }) {
  return (
    <figure className="snap">
      <div className="snap-sheet" aria-hidden="true" />

      <div className="snap-photo-card">
        <span className="snap-tape left" aria-hidden="true" />
        <span className="snap-tape right" aria-hidden="true" />
        <div className="snap-photo">
          <Image src="/yssa.webp" alt={`Portrait of ${name}`} width={900} height={951} priority sizes="(max-width: 640px) 75vw, 300px" />
        </div>
        <figcaption>
          {nickname}, {city} <Heart size={14} className="snap-heart" />
        </figcaption>
      </div>

      <svg className="snap-arrows" viewBox="0 0 540 584" aria-hidden="true">
        <defs>
          <marker id="arrowHead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 L8 5 L1 9" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>
        {notes.slice(0, 3).map((_, i) => (
          <path key={i} d={ARROWS[i]} pathLength={1} markerEnd="url(#arrowHead)" style={{ ["--d" as string]: `${0.9 + i * 0.35}s` }} />
        ))}
      </svg>

      <ul className="snap-notes">
        {notes.slice(0, 3).map((n, i) => (
          <li key={n} className={`snap-note n${i + 1}`} style={{ ["--d" as string]: `${0.7 + i * 0.35}s` }}>
            <span>{n}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
