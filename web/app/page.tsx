import ContactForm from "@/components/ContactForm";
import { Flower, Heart, Rosette, Sparkle } from "@/components/Ornaments";
import LookalikeMap from "@/components/LookalikeMap";
import IdCard from "@/components/IdCard";
import WorkVisual from "@/components/WorkVisual";
import { getProfile } from "@/lib/api";

export const dynamic = "force-dynamic";

const polaroidTints = ["var(--petal)", "var(--lilac)", "var(--butter)", "var(--peach)"];

export default async function Home() {
  const p = await getProfile();
  const [featured, ...builds] = [...p.builds].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const [first, ...rest] = p.name.split(" ");

  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a href="#" className="mark" aria-label={`${p.name}, back to top`}>
            <Sparkle size={16} /> Yssa
          </a>
          <nav aria-label="Sections">
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="name">
          <Sparkle className="spark s1" size={34} />
          <Sparkle className="spark s2" size={18} />
          <Sparkle className="spark s3" size={24} />
          <div className="wrap hero-in">
            <div className="intro">
              <p className="hello">Hi, I’m</p>
              <h1 id="name">
                {first}
                <br />
                {rest.join(" ")}
              </h1>
              <p className="role">{p.role}</p>
              <p className="lede">{p.intro}</p>
              <ul className="chips hero-tools" aria-label="Tools I work with">
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="cta">
                <a className="pill solid" href="#contact">Get in touch</a>
                <a className="pill ghost" href={p.links.linkedin}>LinkedIn</a>
                <a className="pill ghost" href={p.links.github}>GitHub</a>
              </div>
              <p className="where">Based in {p.location}</p>
            </div>

            <IdCard name={p.name} nickname="Yssa" role={p.jobs.find((j) => j.current)?.role ?? "Data Analyst"} location={p.location} tools={p.tools} />
          </div>
        </section>

        <section className="band blush" id="experience" aria-labelledby="exp-h">
          <div className="wrap">
            <div className="head">
              <h2 id="exp-h">Experience</h2>
              <p>From web scraping as an intern to forecasting a national electricity market, then data work in healthcare.</p>
            </div>
            <ol className="timeline">
              {p.jobs.map((j) => (
                <li key={j.role + j.when} className={j.current ? "job now" : "job"}>
                  <p className="when">{j.when}</p>
                  <Flower className="bloom" />
                  <div className="job-body">
                    <h3>{j.role}</h3>
                    <p className="org">{j.org}</p>
                    <p className="place">{j.place}</p>
                    <ul>
                      {j.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    {j.tools && (
                      <ul className="chips" aria-label="Tools">
                        {j.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band lilac" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="head">
              <h2 id="work-h">Selected work</h2>
              <p>Models, apps and dashboards I’ve built on the job, from healthcare marketing to electricity trading. The pictures are illustrations, not real data.</p>
            </div>
            {featured && (
            <article className={featured.visual ? "feature with-visual" : "feature"}>
              <span className="tape" aria-hidden="true" />
              <div className="feature-text">
                <p className="meta">{featured.where}</p>
                <h3>{featured.title}</h3>
                <p>{featured.text}</p>
              </div>
              {featured.visual === "lookalike" && (
                <figure className="feature-map">
                  <LookalikeMap />
                  <figcaption>Illustrative map, not real doctor data.</figcaption>
                </figure>
              )}
            </article>
            )}
            <div className="stickers">
              {builds.map((b) => (
                <article key={b.title} className="sticker">
                  {b.visual && b.visual !== "lookalike" && <WorkVisual kind={b.visual} />}
                  <p className="meta">{b.where}</p>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band blush" id="projects" aria-labelledby="proj-h">
          <div className="wrap">
            <div className="head">
              <h2 id="proj-h">Projects</h2>
              <p>University and personal projects, from computer vision to mobile apps.</p>
            </div>
            <ul className="polaroids">
              {p.projects.map((pr, i) => (
                <li key={pr.title} className="polaroid">
                  <div className="photo" style={{ background: polaroidTints[i % polaroidTints.length] }}>
                    <span className="year">{pr.year}</span>
                    <h3>{pr.title}</h3>
                  </div>
                  <p className="stack">{pr.stack.join(", ")}</p>
                  <p>{pr.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band petal" id="skills" aria-labelledby="sk-h">
          <div className="wrap">
            <div className="head">
              <h2 id="sk-h">Skills and credentials</h2>
            </div>
            <div className="split">
              <div className="col">
                <div className="award">
                  <Rosette size={64} />
                  <div>
                    <p className="award-title">{p.award.title}</p>
                    <p className="award-event">{p.award.event}</p>
                    <p>{p.award.text}</p>
                  </div>
                </div>
                {p.skills.map((s) => (
                  <div key={s.group} className="skill-group">
                    <h3>{s.group}</h3>
                    <ul className="chips">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {p.education.map((e) => (
                  <div key={e.school} className="edu">
                    <p className="edu-school">{e.school}</p>
                    <p>
                      {e.degree}, {e.years}
                    </p>
                  </div>
                ))}
              </div>
              <div className="col">
                <h3 className="certs-h">Certifications</h3>
                <ul className="certs">
                  {p.certs.map((c) => (
                    <li key={c.name + c.date}>
                      <Sparkle size={12} className="bullet" />
                      <div>
                        <p className="cert-name">{c.name}</p>
                        <p className="cert-by">{c.issuer}</p>
                      </div>
                      <span className="cert-date">{c.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="band plum" id="contact" aria-labelledby="c-h">
          <div className="wrap contact-in">
            <div>
              <h2 id="c-h">Let’s talk data</h2>
              <p>I’m glad to hear about forecasting, dashboards, data pipelines, or a role where I can do more of them. Send a note here or email me directly.</p>
              <p className="addr">{p.email}</p>
              <div className="cta">
                <a className="pill light" href={`mailto:${p.email}`}>Email me</a>
                <a className="pill outline-light" href={p.links.linkedin}>LinkedIn</a>
                <a className="pill outline-light" href={p.links.github}>GitHub</a>
              </div>
            </div>
            <ContactForm email={p.email} />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <Heart size={14} /> {new Date().getFullYear()} {p.name}
        </div>
      </footer>
    </>
  );
}
