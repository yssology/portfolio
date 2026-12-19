import { CopyEmail, CountUp, Rotator, TiltPortrait } from "@/components/HeroBits";
import Nav from "@/components/Nav";
import Work from "@/components/Work";
import { getProfile } from "@/lib/api";

export const dynamic = "force-dynamic";

const ROTATING = ["lookalike audiences", "content preferences", "price forecasts", "live dashboards", "pipelines that run themselves"];

function Plus() {
  return (
    <span className="chev" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
    </span>
  );
}

export default async function Home() {
  const p = await getProfile();
  const city = p.location.split(",")[0];
  const nameParts = p.name.split(" ");
  const last = nameParts.pop();
  const certsShown = p.certs.slice(0, 4);
  const certsMore = p.certs.slice(4);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: "Data Analyst",
    worksFor: { "@type": "Organization", name: "Docquity" },
    address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "PH" },
    email: `mailto:${p.email}`,
    url: process.env.SITE_URL ?? "https://alyssa-lee.vercel.app",
    sameAs: [p.links.linkedin, p.links.github],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Nav />

      <main id="top">
        {/* Hero */}
        <section className="hero" aria-labelledby="name">
          <div className="wrap hero-in">
            <div>
              {p.openTo && (
                <p className="open-to">
                  <span className="open-dot" aria-hidden="true" />
                  {p.openTo}
                </p>
              )}
              <p className="hello">Hi, I’m Yssa, a <b>data analyst at Docquity</b></p>
              <h1 id="name">
                {nameParts.join(" ")}
                <br />
                {last}
              </h1>
              <Rotator words={ROTATING} />
              <p className="lede">{p.intro}</p>
              <div className="hero-cta">
                <a className="btn primary" href="#work">See my work</a>
                <a className="btn" href="#contact">Get in touch</a>
                <span className="socials">
                  <a className="text-link" href="/resume">Resume</a>
                  <a className="text-link" href={p.links.linkedin}>LinkedIn</a>
                  <a className="text-link" href={p.links.github}>GitHub</a>
                </span>
              </div>
            </div>
            <TiltPortrait name={p.name} city={city} timeZone="Asia/Manila" />
          </div>
        </section>

        {/* Impact numbers */}
        {p.impact.length > 0 && (
          <section className="impact" aria-label="Impact at a glance">
            <div className="wrap">
              <ul className="impact-grid">
                {p.impact.map((m) => (
                  <li key={m.label}>
                    <CountUp value={m.value} suffix={m.suffix} />
                    <p className="impact-label">{m.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Selected work */}
        <section className="section" id="work" aria-labelledby="work-h" style={{ borderTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">Selected work</h2>
              <p>Models, apps and dashboards I’ve built on the job, from healthcare marketing to electricity trading.</p>
            </div>
            <Work builds={p.builds} />
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience" aria-labelledby="exp-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="exp-h">Experience</h2>
              <p>From web scraping as an intern to forecasting a national electricity market, then data work in healthcare. Open a role to read more.</p>
            </div>
            <ol className="timeline">
              {p.jobs.map((j) => (
                <li key={j.role + j.when}>
                  <details className="role" open={j.current}>
                    <summary>
                      <span className="when">{j.when}</span>
                      <div>
                        <h3>
                          {j.role}
                          {j.current && <span className="now-badge">Now</span>}
                        </h3>
                        <p className="org">
                          <b>{j.org}</b>, {j.place}
                        </p>
                      </div>
                      <Plus />
                    </summary>
                    <div className="role-body">
                      <ul>
                        {j.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects" aria-labelledby="proj-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="proj-h">Projects</h2>
              <p>University and personal projects, from computer vision to mobile apps.</p>
            </div>
            <ul className="projects">
              {p.projects.map((pr) => (
                <li key={pr.title}>
                  <details className="project">
                    <summary>
                      <span className="yr">{pr.year}</span>
                      <h3>{pr.title}</h3>
                      <span className="stack">{pr.stack.join(", ")}</span>
                      <span className="plus" aria-hidden="true">+</span>
                    </summary>
                    <p className="project-body">{pr.text}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills and credentials */}
        <section className="section" id="skills" aria-labelledby="sk-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="sk-h">Skills</h2>
              <p>The tools I use day to day, grouped by where they sit in the work.</p>
            </div>
            <div className="skills">
              {p.skills.map((s) => (
                <div key={s.group}>
                  <h3>{s.group}</h3>
                  <ul className="tags">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="creds">
              <div>
                <div className="cred-card">
                  <p className="k">Award</p>
                  <h3>{p.award.title}</h3>
                  <p>
                    <b>{p.award.event}.</b> {p.award.text}
                  </p>
                </div>
                {p.education.map((e) => (
                  <div key={e.school} className="cred-card">
                    <p className="k">Education</p>
                    <h3>{e.school}</h3>
                    <p>
                      {e.degree}, {e.years}
                    </p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="certs-h">Certifications</h3>
                <ul className="certs">
                  {certsShown.map((c) => (
                    <li key={c.name + c.date}>
                      <span>
                        {c.name}
                        <br />
                        <span className="by">{c.issuer}</span>
                      </span>
                      <span className="date">{c.date}</span>
                    </li>
                  ))}
                </ul>
                {certsMore.length > 0 && (
                  <details className="more">
                    <summary>
                      <span className="show">Show all {p.certs.length}</span>
                      <span className="hide">Show fewer</span>
                    </summary>
                    <ul className="certs">
                      {certsMore.map((c) => (
                        <li key={c.name + c.date}>
                          <span>
                            {c.name}
                            <br />
                            <span className="by">{c.issuer}</span>
                          </span>
                          <span className="date">{c.date}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact" id="contact" aria-labelledby="c-h">
          <div className="wrap contact-in">
            <h2 id="c-h">Let’s talk data</h2>
            <div className="reach">
              <p className="lead">For work, collaborations and everything else, reach me at</p>
              <div className="email-row">
                <a className="email" href={`mailto:${p.email}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
                  <span>{p.email}</span>
                </a>
                <CopyEmail email={p.email} />
              </div>
              <div className="socials">
                <a className="text-link" href={p.links.linkedin}>LinkedIn</a>
                <a className="text-link" href={p.links.github}>GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {p.name}</span>
        </div>
      </footer>
    </>
  );
}
