import type { Metadata } from "next";
import ResumeToolbar from "@/components/ResumeToolbar";
import { getProfile } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume | Alyssa Alexandra Lee",
  description: "One-page resume of Alyssa Alexandra Lee, data analyst.",
};

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default async function ResumePage() {
  const p = await getProfile();
  const r = p.resume;

  if (!r) {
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
          <p className="cv-title">{r.title}</p>
          <p className="cv-contact">
            <span>{p.location.replace("Philippines", "PH")}</span>
            <a href={`mailto:${p.email}`}>{p.email}</a>
            <a href={p.links.linkedin}>{strip(p.links.linkedin)}</a>
            <a href={p.links.github}>{strip(p.links.github)}</a>
          </p>
        </header>

        <section className="cv-sec">
          <h2>Summary</h2>
          <p>{r.summary}</p>
        </section>

        <section className="cv-sec">
          <h2>Experience</h2>
          <div className="cv-jobs">
            {r.jobs.map((j) => (
              <div key={j.role + j.when} className="cv-job">
                <div className="cv-row">
                  <h3>
                    {j.role} — {j.org}
                  </h3>
                  <span className="cv-when">{j.when}</span>
                </div>
                <p className="cv-place">{j.place}</p>
                {j.points.length > 0 && (
                  <ul>
                    {j.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="cv-sec">
          <h2>Technical Skills</h2>
          <div className="cv-lines">
            {r.skills.map((s) => (
              <p key={s.group}>
                <b>{s.group}:</b> {s.items}
              </p>
            ))}
          </div>
        </section>

        <section className="cv-sec">
          <h2>Education</h2>
          {p.education.map((e) => (
            <div key={e.school}>
              <div className="cv-row">
                <h3>{e.degree}</h3>
                <span className="cv-when">{e.years}</span>
              </div>
              <p className="cv-place">{e.school}</p>
            </div>
          ))}
          {r.awards.length > 0 && (
            <ul className="cv-edu">
              {r.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="cv-sec">
          <h2>Certifications &amp; Training</h2>
          <div className="cv-lines">
            {r.certs.map((c) => (
              <p key={c.group}>
                <b>{c.group}:</b> {c.items}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
