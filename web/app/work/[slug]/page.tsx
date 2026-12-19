import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LookalikeMap from "@/components/LookalikeMap";
import Nav from "@/components/Nav";
import WorkVisual from "@/components/WorkVisual";
import { getProfile } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProfile();
  const c = p.cases.find((x) => x.slug === slug);
  if (!c) return { title: "Case study not found" };
  return {
    title: `${c.title} | ${p.name}`,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: c.title, description: c.summary, type: "article", url: `/work/${c.slug}`, images: ["/opengraph-image.jpg"] },
    twitter: { card: "summary_large_image", title: c.title, description: c.summary, images: ["/twitter-image.jpg"] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProfile();
  const i = p.cases.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = p.cases[i];
  const next = p.cases[(i + 1) % p.cases.length];

  return (
    <>
      <Nav />
      <main className="case" id="top">
        <div className="wrap case-wrap">
          <Link className="back-link" href="/#work">
            <span aria-hidden="true">←</span> All work
          </Link>

          <header className="case-head">
            <p className="meta">
              {c.where}, {c.when}
            </p>
            <h1>{c.title}</h1>
            <p className="case-summary">{c.summary}</p>
          </header>

          <dl className="case-facts">
            <div>
              <dt>My role</dt>
              <dd>{c.myRole}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{c.tools.join(", ")}</dd>
            </div>
          </dl>

          <figure className={`case-figure case-figure-${c.visual}`}>
            {c.visual === "lookalike" ? <LookalikeMap /> : <WorkVisual kind="forecast" />}
            <figcaption>
              {c.visual === "lookalike"
                ? "Hover or tap a filled dot to see its lookalikes. "
                : ""}
              Illustration, not real data.
            </figcaption>
          </figure>

          <section className="case-sec" aria-labelledby="problem-h">
            <h2 id="problem-h">The problem</h2>
            <p>{c.problem}</p>
          </section>

          <section className="case-sec" aria-labelledby="approach-h">
            <h2 id="approach-h">What I did</h2>
            <ol className="case-steps">
              {c.approach.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="case-sec" aria-labelledby="result-h">
            <h2 id="result-h">The result</h2>
            <ul className="case-results">
              {c.result.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <nav className="case-foot" aria-label="More">
            {next && next.slug !== c.slug && (
              <Link className="case-next" href={`/work/${next.slug}`}>
                <span className="meta">Next case study</span>
                <span className="case-next-title">{next.title}</span>
              </Link>
            )}
            <div className="case-cta">
              <p>Working on something similar?</p>
              <Link className="btn primary" href="/#contact">
                Get in touch
              </Link>
            </div>
          </nav>
        </div>
      </main>
    </>
  );
}
