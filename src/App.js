import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './App.css';
import avatar from './assets/profile.jpg';
import { profile, board, stats, experience, projects, skills, education } from './data';

const NAV = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function Header({ active, theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <img src={avatar} alt="" width="32" height="32" />
        <span>{profile.name}</span>
      </a>
      <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
        {NAV.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? 'active' : ''}
            aria-current={active === id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title="Switch theme"
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          )}
        </button>
        <button
          className="icon-btn menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}

function LedBoard() {
  const [i, setI] = useState(0);
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      setBlink(true);
      setTimeout(() => {
        setI((n) => (n + 1) % board.length);
        setBlink(false);
      }, 180);
    }, 3200);
    return () => clearInterval(t);
  }, []);
  const cur = board[i];
  return (
    <div className="led" role="img" aria-label={`Things I have built: ${board.map((b) => b.head).join(', ')}`}>
      <div className={`led-text ${blink ? 'off' : ''}`} aria-hidden="true">
        <div className="led-head">{cur.head}</div>
        <div className="led-line">{cur.line}</div>
      </div>
      <div className="led-dots" aria-hidden="true">
        {board.map((b, n) => (
          <button key={b.head} tabIndex={-1} className={n === i ? 'on' : ''} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}

function Portrait() {
  const [broken, setBroken] = useState(false);
  const rows = [
    ['Name', profile.name],
    ['Role', 'Java & Full-Stack Developer'],
    ['Experience', '4+ years'],
    ['Based in', profile.location],
  ];
  return (
    <figure className="portrait pdoc">
      <div className="pdoc-head">Developer profile</div>
      <div className="portrait-frame">
        {broken ? <span className="mono">A</span> : <img src={avatar} alt="Portrait of Abhishek" onError={() => setBroken(true)} />}
      </div>
      <dl className="pdoc-rows">
        {rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
        <div><dt>Status</dt><dd className="pstatus"><i aria-hidden="true" />Open to opportunities</dd></div>
      </dl>
    </figure>
  );
}

function CountUp({ value }) {
  const m = String(value).match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : '';
  const [n, setN] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return undefined; }
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1200, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function ProgressBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setW(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="progress" style={{ width: `${w}%` }} aria-hidden="true" />;
}

function Marquee() {
  const items = ['Java', 'Spring Boot', 'Hibernate', 'React', 'Next.js', 'TypeScript', 'MySQL', 'PostgreSQL', 'Redis', 'Drizzle ORM', 'Linux', 'Git'];
  return (
    <div className="marquee" aria-label="Core technologies">
      <div className="marquee-track" aria-hidden="true">
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
      <ul className="sr-only">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce) return undefined;
    const undo = [];
    const els = document.querySelectorAll('.section-head, .timeline > li, .project, .skill-group, .edu-grid > div, .contact-grid > *');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    undo.push(() => io.disconnect());
    if (fine) {
      const root = document.documentElement;
      root.classList.add('has-cursor');
      const dot = document.querySelector('.cursor-dot');
      const ring = document.querySelector('.cursor-ring');
      let x = -100, y = -100, rx = -100, ry = -100, raf;
      const loop = () => {
        rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
        ring.style.transform = `translate(${rx}px,${ry}px)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      const move = (e) => {
        x = e.clientX; y = e.clientY;
        dot.style.transform = `translate(${x}px,${y}px)`;
        const t = e.target;
        ring.classList.toggle('hot', !!t.closest('a, button, [role=tab]'));
        ring.classList.toggle('hide', !!t.closest('input, textarea'));
        const b = t.closest('.btn');
        if (b) {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(x - r.left - r.width / 2) * 0.18}px,${(y - r.top - r.height / 2) * 0.28}px)`;
        }
        const c = t.closest('.pdoc');
        if (c) {
          const r = c.getBoundingClientRect();
          const px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
          c.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
        }
      };
      const out = (e) => {
        const b = e.target.closest && e.target.closest('.btn'); if (b) b.style.transform = '';
        const c = e.target.closest && e.target.closest('.pdoc'); if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
      };
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('mouseout', out);
      undo.push(() => {
        cancelAnimationFrame(raf); root.classList.remove('has-cursor');
        window.removeEventListener('pointermove', move); document.removeEventListener('mouseout', out);
      });
    }
    return () => undo.forEach((f) => f());
  }, []);
  return (
    <>
      <div className="cursor-ring" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
    </>
  );
}

function Hero() {
  return (
    <section
      className="hero"
      id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="kicker">{profile.title}, {profile.location}</p>
          <h1>I build software that runs on buses, scoreboards and storefronts.</h1>
          <p className="lede">{profile.summary}</p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">Get in touch</a>
            <a className="btn" href={profile.resume} download>Download resume</a>
          </div>
        </div>
        <Portrait />
      </div>
      <LedBoard />
    </section>
  );
}

function Section({ id, title, intro, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-head">
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About" intro="Software developer with 4+ years of experience across desktop, web and back-end systems.">
      <div className="about-grid">
        <div className="prose">
          <p>
            I work through the whole cycle: requirement analysis, coding, testing, debugging and performance
            tuning. At AuroTec I build Java products used in transport and sports, and I use Java 8 features such
            as Streams and functional interfaces to keep that code lean.
          </p>
          <p>
            Since June 2026 I have also been the freelance full-stack developer behind Techaagam, taking an
            e-commerce platform from schema design to a catalogue of 219 products. I am comfortable on Linux and
            WSL, and I care about stable releases.
          </p>
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt><CountUp value={s.value} /></dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Where I have worked, most recent first.">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.org}>
            <div className="tl-meta">
              <span className="tl-period">{job.period}</span>
              <span className="tl-place">{job.place}</span>
            </div>
            <div className="tl-body">
              <h3>{job.role}, {job.org}</h3>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const FILTERS = [
  ['all', 'All'],
  ['web', 'Web'],
  ['desktop', 'Desktop'],
  ['backend', 'Back end'],
];

function Projects() {
  const [filter, setFilter] = useState('all');
  const list = projects.filter((p) => filter === 'all' || p.kind === filter);
  return (
    <Section id="projects" title="Projects" intro="Products I have built and shipped, plus earlier work from my MCA years.">
      <div className="filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={filter === id} className={filter === id ? 'on' : ''} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <ul className="project-list">
        {list.map((p) => (
          <li key={p.name} className={p.featured ? 'project featured' : 'project'}>
            <div className="project-main">
              <h3>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}<span className="ext" aria-hidden="true"> ↗</span></a>
                ) : (
                  p.name
                )}
              </h3>
              <p>{p.blurb}</p>
            </div>
            <ul className="chips" aria-label="Technologies">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The tools I reach for, grouped by what they do.">
      <div className="skills-grid">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education" intro="Degree, certifications and languages.">
      <div className="edu-grid">
        <div>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <p className="muted">{education.year}</p>
        </div>
        <div>
          <h3>Certifications</h3>
          <ul className="plain">
            {education.certs.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Languages</h3>
          <p>{education.languages}</p>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const send = (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', msg: 'Sending…' });
    emailjs
      .sendForm('abhishek_123', 'abhishek_7975', form.current, 'OGtACF7fkCnGGIa4z')
      .then(() => {
        setStatus({ state: 'ok', msg: 'Message sent. I will reply by email soon.' });
        form.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setStatus({ state: 'error', msg: `Message not sent. Email me directly at ${profile.email}.` });
      });
  };

  return (
    <Section id="contact" title="Contact" intro="Open to full-stack and Java roles, and freelance projects.">
      <div className="contact-grid">
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          <p className="muted">{profile.location}</p>
          {profile.socials.github && <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          {profile.socials.linkedin && <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          <a className="btn" href={profile.resume} download>Download resume</a>
        </div>
        <form ref={form} onSubmit={send} className="form">
          <label>
            Your name
            <input type="text" name="user_name" autoComplete="name" required />
          </label>
          <label>
            Your email
            <input type="email" name="user_email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button className="btn primary" type="submit" disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className={`status ${status.state}`} role="status" aria-live="polite">{status.msg}</p>
        </form>
      </div>
    </Section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection(NAV.map(([id]) => id));
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <ProgressBar />
      <Effects />
      <Header active={active} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
