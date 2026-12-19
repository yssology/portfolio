import type { Metadata } from "next";
import ResumeToolbar from "@/components/ResumeToolbar";
import { getProfile, type ResumeEntry } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume | Alyssa Alexandra Lee",
  description: "One-page resume of Alyssa Alexandra Lee, data analyst.",
  alternates: { canonical: "/resume" },
  openGraph: { title: "Resume | Alyssa Alexandra Lee", url: "/resume", images: ["/opengraph-image.jpg"] },
};

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Entry({ e }: { e: ResumeEntry }) {
  return (
    <div className="cv-entry">
      <div className="cv-row">
        <b>{e.title}</b>
        <b className="cv-when">{e.place ?? e.when}</b>
      </div>
      <div className="cv-row">
        <i>{e.sub}</i>
        {e.place && <b className="cv-when">{e.when}</b>}
      </div>
      <Bullets items={e.points} />
    </div>
  );
}

export default async function ResumePage() {
  const p = await getProfile();
  const r = p.resume;

  if (!r || !r.links) {
    return (
      <main className="load-error">
        <h1>The resume isn’t set up yet</h1>
        <p>Add a resume section to the portfolio content, then reload this page.</p>
      </main>
    );
  }

  return (
    <div className="resume-shell">
      <ResumeToolbar />

      <article className="paper" aria-label={`Resume of ${p.name}`}>
        <header className="cv-head">
          <h1>{p.name}</h1>
          <p className="cv-contact">
            {r.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
        </header>

        <section className="cv-sec">
          <h2>Education</h2>
          {r.education.map((e) => (
            <Entry key={e.title} e={e} />
          ))}
        </section>

        <section className="cv-sec">
          <h2>Work Experience</h2>
          {r.jobs.map((j) => (
            <div key={j.role + j.when} className="cv-entry">
              <div className="cv-row">
                <span>
                  <b className="cv-role">{j.role}</b>, {j.org} | {j.place}
                </span>
                <b className="cv-when">{j.when}</b>
              </div>
              <i className="cv-about">{j.about}</i>
              <Bullets items={j.points} />
            </div>
          ))}
        </section>

        <section className="cv-sec">
          <h2>Projects</h2>
          {r.projects.map((e) => (
            <Entry key={e.title} e={e} />
          ))}
        </section>

        <section className="cv-sec">
          <h2>Additional Information</h2>
          <h3>Technical Skills</h3>
          <Bullets items={r.skills.map((s) => `${s.group}: ${s.items}`)} />
          <h3>Certifications</h3>
          <Bullets items={r.certs} />
        </section>
      </article>
    </div>
  );
}
