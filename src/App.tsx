import { useEffect, useState, type FormEvent } from "react";
import { about, caseStudies, contact, education, hero, jobs, patterns, profile, skills, type CaseStudy } from "./data";

const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M3 9L9 3M9 3H4M9 3V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          Omar Thompson<span className="brand-dot" aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
        </button>
        <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
          <a className="btn btn-outline btn-sm" href={profile.qortex} target="_blank" rel="noopener">
            Qortex CX <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <p className="eyebrow">
          <span className="pulse" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero-title">
          I build the systems <br />
          <span className="accent">that run</span> <br className="br-md" />
          the business.
        </h1>
        <p className="hero-lead">{hero.lead}</p>
        <ul className="chips" aria-label="Core stack">
          {hero.tags.map((t) => (
            <li key={t} className="chip mono">
              {t}
            </li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn btn-primary" href="#work">
            See the work
          </a>
          <a className="btn btn-outline" href={profile.qortex} target="_blank" rel="noopener">
            Qortex CX <Arrow />
          </a>
          <a className="btn btn-ghost" href={profile.resume} download>
            Résumé (PDF)
          </a>
        </div>
        <dl className="stats">
          {hero.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, intro, id }: { kicker: string; title: React.ReactNode; intro?: string; id: string }) {
  return (
    <div className="section-head">
      <p className="kicker mono">// {kicker}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <SectionHead
            kicker="about"
            id="about-title"
            title={
              <>
                {about.heading[0]}
                <br />
                <span className="accent">{about.heading[1]}</span>
              </>
            }
          />
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="prose">
              {p}
            </p>
          ))}
          <ul className="traits">
            {about.traits.map((t) => (
              <li key={t.title} className="card trait">
                <strong>{t.title}</strong>
                <span>{t.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="about-side">
          <figure className="card portrait">
            <img src="/omar.jpg" alt="Omar Thompson" width="894" height="894" loading="lazy" />
            <figcaption>
              <strong>{profile.name}</strong>
              <span>
                {profile.role}, {profile.company} · {profile.location}
              </span>
              <span className="portrait-links">
                <a href={profile.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener">
                  GitHub
                </a>
              </span>
            </figcaption>
          </figure>
          <a className="card now" href={profile.qortex} target="_blank" rel="noopener">
            <span className="mono now-label">
              <span className="pulse" aria-hidden="true" /> currently building
            </span>
            <strong>
              Qortex CX <Arrow />
            </strong>
            <span>Browser calling, CRM and AI voice agents for small sales teams, at CallQ.</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <figure className="arch" aria-label="Qortex CX high-level architecture">
      <div className="arch-row">
        <span className="arch-node">
          CRM<small>React · RBAC</small>
        </span>
        <span className="arch-node">
          Dialer<small>Twilio Voice</small>
        </span>
        <span className="arch-node">
          Live monitor<small>managers</small>
        </span>
      </div>
      <div className="arch-link" aria-hidden="true" />
      <div className="arch-row">
        <span className="arch-node arch-gateway">
          Gateway<small>one JWT session · Entra ID sign-in</small>
        </span>
      </div>
      <div className="arch-link" aria-hidden="true" />
      <div className="arch-row arch-row-4">
        <span className="arch-node">
          PostgreSQL<small>multi-tenant</small>
        </span>
        <span className="arch-node">
          Redis<small>live queue</small>
        </span>
        <span className="arch-node">
          DNC check<small>fails closed</small>
        </span>
        <span className="arch-node">
          ElevenLabs<small>AI voice agents</small>
        </span>
      </div>
      <figcaption>High-level architecture. Implementation details are proprietary.</figcaption>
    </figure>
  );
}

function Flagship({ cs }: { cs: CaseStudy }) {
  return (
    <article className="card flagship" aria-labelledby={`cs-${cs.id}`}>
      <div className="flagship-top">
        <div>
          <p className="badges">
            <span className="badge badge-accent">{cs.kind}</span>
            <span className="badge">
              <span className="pulse" aria-hidden="true" /> {cs.status}
            </span>
          </p>
          <h3 id={`cs-${cs.id}`} className="flagship-title">
            {cs.name} <span>{cs.subtitle}</span>
          </h3>
          <p className="prose">{cs.summary}</p>
          {cs.link && (
            <a className="btn btn-primary btn-sm" href={cs.link.href} target="_blank" rel="noopener">
              {cs.link.label} <Arrow />
            </a>
          )}
        </div>
        <Architecture />
      </div>
      <div className="flagship-cols">
        <div>
          <h4>The problem</h4>
          <p>{cs.problem}</p>
          <h4>Outcomes</h4>
          <ul className="checks">
            {cs.outcomes?.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
        <div>
          <h4>What I built</h4>
          <ul className="bullets">
            {cs.built?.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </div>
      <ul className="chips" aria-label={`${cs.name} stack`}>
        {cs.stack.map((t) => (
          <li key={t} className="chip mono">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Work() {
  const [flagship, ...rest] = caseStudies;
  return (
    <section id="work" className="section section-alt" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          kicker="selected work"
          id="work-title"
          title="Case studies"
          intro="Production systems built for real businesses. Architecture and outcomes, no proprietary source."
        />
        <Flagship cs={flagship} />
        <div className="grid-cards">
          {rest.map((cs) => (
            <article key={cs.id} className="card cs" aria-labelledby={`cs-${cs.id}`}>
              <p className="badges">
                <span className="badge">{cs.kind}</span>
                <span className={`badge${cs.personal ? "" : " badge-ok"}`}>{cs.status}</span>
              </p>
              <h3 id={`cs-${cs.id}`}>{cs.name}</h3>
              <p className="cs-sub">{cs.subtitle}</p>
              <p>{cs.summary}</p>
              <ul className="chips chips-sm" aria-label={`${cs.name} stack`}>
                {cs.stack.map((t) => (
                  <li key={t} className="chip mono">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="card cs cs-cta">
            <h3>Need something like this?</h3>
            <p>I take on a small amount of side work: integrations, internal tools and automation for small teams.</p>
            <a className="btn btn-outline btn-sm" href="#contact">
              Get in touch
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="section" aria-labelledby="approach-title">
      <div className="container">
        <SectionHead
          kicker="how i build"
          id="approach-title"
          title="The hard parts"
          intro="Production code for client work stays private. These are small, self-contained illustrations of how I handle the problems that matter, with no proprietary logic or data."
        />
        <div className="patterns">
          {patterns.map((p) => (
            <article key={p.title} className="pattern">
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <div className="code card">
                <div className="code-bar mono">
                  <span>{p.file}</span>
                  <span>TypeScript</span>
                </div>
                <pre tabIndex={0} aria-label={`${p.title} example code`}>
                  <code>{p.code}</code>
                </pre>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead kicker="technical skills" id="skills-title" title="The stack" />
        <div className="skills-grid">
          {skills.map((g) => (
            <div key={g.group} className="card skill">
              <h3>{g.group}</h3>
              <ul className="chips chips-sm">
                {g.items.map((i) => (
                  <li key={i} className="chip mono">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="edu">
          <h3>Education</h3>
          {education.map((e) => (
            <p key={e.title}>
              <strong>{e.title}</strong> · {e.org}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container">
        <SectionHead
          kicker="experience"
          id="exp-title"
          title="Career timeline"
          intro="Seven years inside large-scale operations at Amazon, then a deliberate move into engineering."
        />
        <ol className="timeline">
          {jobs.map((j) => (
            <li key={j.title + j.dates} className={`job${j.track === "Engineering" ? " job-eng" : ""}`}>
              <div className="job-head">
                <div>
                  <span className="badge">{j.track}</span>
                  <h3>{j.title}</h3>
                  <p className="job-org">
                    {j.org} · {j.place}
                  </p>
                </div>
                <p className="job-dates mono">{j.dates}</p>
              </div>
              <ul className="bullets">
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {j.tags && (
                <ul className="chips chips-sm">
                  {j.tags.map((t) => (
                    <li key={t} className="chip mono">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type FormState = { status: "idle" | "sending" | "sent" | "error"; message?: string };

function Contact() {
  // Web3Forms access key: meant to be public, it only lets the form email Omar.
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const [state, setState] = useState<FormState>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    if (!accessKey) {
      const subject = encodeURIComponent(`Hello from ${name || "your site"}`);
      const body = encodeURIComponent(`${message}\n\n${name} · ${email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }
    if (data.get("botcheck")) return; // honeypot filled: quietly drop
    setState({ status: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio message from ${name}`,
          from_name: "omar-portfolio",
          name,
          email,
          replyto: email,
          message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error();
      form.reset();
      setState({ status: "sent", message: "Thanks, your message is on its way. I usually reply within a day." });
    } catch {
      setState({ status: "error", message: `That didn't send. Email me directly at ${profile.email}.` });
    }
  }

  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <SectionHead
            kicker="contact"
            id="contact-title"
            title={
              <>
                {contact.heading[0]}
                <br />
                <span className="accent">{contact.heading[1]}</span>
              </>
            }
          />
          <p className="prose">{contact.body}</p>
          <dl className="facts">
            {contact.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener">
                linkedin.com/in/thoomar
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener">
                github.com/thoomar
              </a>
            </li>
          </ul>
          <p className="qortex-note">
            {contact.qortexNote.split("qortexcx.ai")[0]}
            <a href={profile.qortex} target="_blank" rel="noopener">
              qortexcx.ai
            </a>
            .
          </p>
        </div>
        <form className="card contact-form" onSubmit={onSubmit} aria-labelledby="form-title">
          <h3 id="form-title">Send a message</h3>
          <label htmlFor="c-name">Name</label>
          <input id="c-name" name="name" autoComplete="name" required />
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="c-msg">What do you need built?</label>
          <textarea id="c-msg" name="message" rows={5} required />
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
          <button className="btn btn-primary" type="submit" disabled={state.status === "sending"}>
            {state.status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {state.message}
          </p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Approach />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Omar Thompson</span>
          <span>
            <a href={profile.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </span>
        </div>
      </footer>
    </>
  );
}
