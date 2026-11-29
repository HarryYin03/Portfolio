import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ─────────────────────────────────────── */
const PROJECTS = [
  {
    title: "Cardivity",
    studio: "Tech Creative",
    description: "AI card game creator — generates rules, visuals, and print-ready decks in minutes for classrooms, training, and events.",
    tags: ["AI", "Web App", "SaaS"],
    live: "https://www.cardivity.com/",
    image: "./images/project1.png",
  },
  {
    title: "Money Map Plus",
    studio: "Tech Creative",
    description: "Save and plan privately with friends or family — encrypted sharing of selected pots, shared goals, and in-app subscriptions.",
    tags: ["Kotlin", "Swift", "Encryption"],
    live: "https://www.tech-creative.co.uk/money-map-plus",
  },
  {
    title: "Money Map Lite",
    studio: "Tech Creative",
    description: "Calm savings tracker for Android & iOS — private, on-device storage, zero accounts, zero stress.",
    tags: ["Android", "iOS", "Finance"],
    live: "https://www.tech-creative.co.uk/money-map-lite",
    image: "./images/project5.png",
  },
  {
    title: "Aulwav",
    studio: "Tech Creative",
    status: "Coming soon",
    description: "Audio recording app for songwriters and music creators — recording, plugins, a sound library, and a sound board.",
    tags: ["iOS", "Audio", "Mobile"],
    live: "https://www.tech-creative.co.uk/aulwav",
  },
  {
    title: "CutEdge Agency",
    studio: "Client work",
    description: "High-impact video editing agency site — scroll-stopping design built to convert viewers into paying clients.",
    tags: ["React", "Vercel", "Web Design"],
    live: "https://cutedge.vercel.app/",
    image: "./images/project6.png",
  },
  {
    title: "Chefz Hub",
    studio: "Product",
    description: "Click & collect platform connecting independent kitchens to one shared collection point — browse, order ahead, and skip the queue.",
    tags: ["React", "Web App", "Food"],
    live: "https://chefz-sandy.vercel.app/",
    code: "https://github.com/HarryYin03/chefz",
    image: "./images/project7.png",
  },
];

const STATS = [
  { value: 2, suffix: "+", label: "Years Building" },
  { value: 5, label: "Products Shipped" },
  { value: 3, label: "Platforms — Web, Android, iOS" },
  { value: 24, suffix: "h", label: "Avg. Response Time" },
];

const SKILLS = [
  "React", "TypeScript", "JavaScript", "Kotlin",
  "Swift", "Android", "Tailwind CSS", "GSAP",
  "Node.js", "REST APIs", "Figma", "Git",
];

/* ─── Components ───────────────────────────────── */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const move = (e) => {
      gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0 });
      gsap.to(ring.current, { x: e.clientX, y: e.clientY, duration: 0.18, ease: "power2.out" });
    };
    const grow = () => gsap.to(ring.current, { scale: 1.8, duration: 0.2 });
    const shrink = () => gsap.to(ring.current, { scale: 1, duration: 0.2 });

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a,button").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

function Navbar() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <header ref={ref} className="nav">
      <a href="#top" className="nav-brand">
        TYH<span>.</span>
      </a>
      <nav className="links">
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="btn-hire" href="mailto:thuyahlaing04@gmail.com">Hire Me →</a>
    </header>
  );
}

function Hero() {
  const headRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(badgeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(headRef.current.children,
        { opacity: 0, y: 60, skewY: 4 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.12 }, "-=0.2")
      .fromTo(subRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.4")
      .fromTo(ctaRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5 }, "-=0.3");
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-noise" />
      <div className="hero-glow" />
      <div className="hero-content">
        <div ref={badgeRef} className="hero-badge">
          <span className="badge-dot" />
          Open to work — freelance, contract &amp; full-time
        </div>
        <h1 ref={headRef}>
          <span className="line">I design &amp; build</span>
          <span className="line grad">real products</span>
          <span className="line">people use.</span>
        </h1>
        <p ref={subRef} className="hero-sub">
          Product developer &amp; UI designer based in the UK, building apps with Tech Creative —
          from AI-powered SaaS to private finance apps on Android &amp; iOS.
        </p>
        <div ref={ctaRef} className="hero-cta">
          <a className="btn-primary" href="#projects">See my work ↓</a>
          <a className="btn-ghost" href="mailto:thuyahlaing04@gmail.com">Let's talk</a>
          <a className="btn-ghost" href="./images/Thu-Ya-Hlaing-CV.pdf" target="_blank" rel="noreferrer">Download CV</a>
        </div>
      </div>
      <div className="hero-avatar-wrap">
        <div className="avatar-ring" />
        <div className="avatar">
          <img src="./images/avatar.jpg" alt="Thu Ya Hlaing" />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const ref = useRef(null);

  useEffect(() => {
    const nums = ref.current.querySelectorAll(".stat-num");
    nums.forEach((el) => {
      const target = +el.dataset.target;
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => gsap.fromTo({ val: 0 }, {
          val: target, duration: 1.6, ease: "power2.out",
          onUpdate() { el.textContent = Math.round(this.targets()[0].val) + (el.dataset.suffix || ""); }
        }, {}),
      });
    });
    gsap.fromTo(ref.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" }
      }
    );
  }, []);

  return (
    <div ref={ref} className="stats">
      {STATS.map((s) => (
        <div key={s.label} className="stat-item">
          <span className="stat-num" data-target={s.value} data-suffix={s.suffix || ""}>{s.value}{s.suffix}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const cards = ref.current.querySelectorAll(".proj-card");
    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: (i % 3) * 0.1,
          scrollTrigger: { trigger: card, start: "top 88%" }
        }
      );

      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        gsap.to(card, { rotateX: -y / 25, rotateY: x / 25, duration: 0.3, ease: "power2.out", transformPerspective: 800 });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "elastic.out(1,0.7)" });
      });
    });
  }, []);

  return (
    <section id="projects" className="section">
      <div className="section-head">
        <p className="section-label">Selected Work</p>
        <h2>Shipped, live &amp; in the wild.</h2>
        <p className="section-sub">Real products with real users — mostly built with Tech Creative, a UK digital product studio.</p>
      </div>
      <div ref={ref} className="proj-grid">
        {PROJECTS.map((p) => (
          <article key={p.title} className="proj-card">
            <div
              className={`proj-thumb ${p.image ? "" : "proj-thumb-fallback"}`}
              style={p.image ? { backgroundImage: `url(${p.image})` } : undefined}
            >
              {!p.image && <span className="proj-monogram">{p.title[0]}</span>}
              <div className="proj-overlay">
                <div className="proj-links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="proj-link">Live ↗</a>}
                  {!p.live && p.code && <a href={p.code} target="_blank" rel="noreferrer" className="proj-link">Code ↗</a>}
                </div>
              </div>
            </div>
            <div className="proj-body">
              <div className="proj-tags">
                {p.tags.map((t) => <span key={t} className="proj-tag">{t}</span>)}
              </div>
              <p className="proj-studio">
                {p.studio}
                {p.status && <span className="proj-status">{p.status}</span>}
              </p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          </article>
        ))}
      </div>
      <a
        className="github-more"
        href="https://github.com/HarryYin03"
        target="_blank"
        rel="noreferrer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
        See all my projects on GitHub →
      </a>
    </section>
  );
}

function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(ref.current.querySelectorAll(".skill-pill"),
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1, scale: 1, stagger: 0.05, duration: 0.4, ease: "back.out(1.7)",
        scrollTrigger: { trigger: ref.current, start: "top 85%" }
      }
    );
  }, []);

  return (
    <section className="section skills-section">
      <div className="section-head">
        <p className="section-label">What I use</p>
        <h2>My toolkit.</h2>
      </div>
      <div ref={ref} className="skills-grid">
        {SKILLS.map((s) => (
          <div key={s} className="skill-pill">{s}</div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" }
      }
    );
  }, []);

  return (
    <section id="about" className="section">
      <div className="section-head">
        <p className="section-label">About me</p>
        <h2>The person behind the code.</h2>
      </div>
      <div ref={ref} className="about-grid">
        <div className="about-text">
          <p>
            I'm a product developer &amp; UI designer who genuinely cares about making things look
            and feel exceptional. Most of my work is with Tech Creative, a UK digital product studio,
            where I've shipped Cardivity (an AI card game SaaS) and the Money Map savings apps on
            Google Play and the App Store.
          </p>
          <p>
            I work across web and mobile: React front ends, native Android (Kotlin) and iOS (Swift),
            subscriptions and billing, encrypted sharing, and responsive design. I work fast, communicate clearly, and always
            push for the last 10% of polish that makes users notice.
          </p>
          <div className="about-cta">
            <a className="btn-primary" href="./images/Thu-Ya-Hlaing-CV.pdf" target="_blank" rel="noreferrer">Download CV</a>
            <a className="btn-outline" href="https://github.com/HarryYin03" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="about-card">
          <div className="about-avatar">
            <img src="./images/avatar.jpg" alt="Thu Ya Hlaing" />
          </div>
          <div className="about-info">
            <div className="info-row"><span>Based in</span><strong>United Kingdom</strong></div>
            <div className="info-row"><span>Availability</span><strong className="avail">Open to work ✓</strong></div>
            <div className="info-row"><span>Focus</span><strong>Web · Mobile · UI Design</strong></div>
            <div className="info-row"><span>LinkedIn</span>
              <a href="https://www.linkedin.com/in/thuya-hlaing-5308782a5" target="_blank" rel="noreferrer">Profile ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 50, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" }
      }
    );
  }, []);

  return (
    <section id="contact" className="section contact-section">
      <div ref={ref} className="contact-card">
        <div className="contact-glow" />
        <p className="section-label">Ready to collaborate?</p>
        <h2>Let's build something<br />great together.</h2>
        <p className="contact-sub">
          Whether it's a new product, a redesign, or a freelance sprint — I'm ready to help.
        </p>
        <div className="contact-cta">
          <a className="btn-primary" href="mailto:thuyahlaing04@gmail.com">thuyahlaing04@gmail.com →</a>
          <a className="btn-outline-light" href="https://www.linkedin.com/in/thuya-hlaing-5308782a5" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}

/* ─── App ──────────────────────────────────────── */
export default function App() {
  return (
    <div className="site">
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Thu Ya Hlaing · Designed &amp; built by me</p>
        <div className="footer-links">
          <a href="https://github.com/HarryYin03" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/thuya-hlaing-5308782a5" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:thuyahlaing04@gmail.com">Email</a>
        </div>
      </footer>
    </div>
  );
}
