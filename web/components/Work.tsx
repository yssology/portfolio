"use client";

import Link from "next/link";
import { useState } from "react";
import type { Build } from "@/lib/api";
import LookalikeMap from "./LookalikeMap";
import WorkVisual from "./WorkVisual";

const AREAS = ["All", "Healthcare", "Energy"] as const;

export default function Work({ builds }: { builds: Build[] }) {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [run, setRun] = useState(0);

  const featured = builds.find((b) => b.featured);
  const shown = builds.filter((b) => b !== featured && (area === "All" || b.area === area));
  const showFeatured = featured && (area === "All" || featured.area === area);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter work by area">
        {AREAS.map((a) => (
          <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>
            {a}
          </button>
        ))}
      </div>

      {showFeatured && (
        <article className="feature">
          <div>
            <p className="meta">{featured.where}</p>
            <h3>{featured.title}</h3>
            <p className="desc">{featured.text}</p>
            {featured.slug && (
              <Link className="case-link" href={`/work/${featured.slug}`}>
                Read the case study <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          {featured.visual === "lookalike" && (
            <figure className="feature-map">
              <LookalikeMap runKey={run} />
              <figcaption>
                <span>Hover or tap a filled dot to see its lookalikes. Illustration, not real data.</span>
                <button type="button" className="replay" onClick={() => setRun((r) => r + 1)}>
                  Run again
                </button>
              </figcaption>
            </figure>
          )}
        </article>
      )}

      <ul className="work-grid" key={area}>
        {shown.map((b) => (
          <li key={b.title} className="work-card">
            {b.visual && b.visual !== "lookalike" && <WorkVisual kind={b.visual} />}
            <p className="meta">{b.where}</p>
            <h3>{b.title}</h3>
            <p className="desc">{b.text}</p>
            {b.slug && (
              <Link className="case-link" href={`/work/${b.slug}`}>
                Read the case study <span aria-hidden="true">→</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
      <p className="work-note">The pictures are illustrations of each project, not real data.</p>
    </>
  );
}
