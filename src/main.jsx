import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, ArrowRight, Download, Github, Linkedin, Mail, MapPin, Phone,
  Menu, X, Sun, Moon, Code2, GraduationCap, Check, Copy, ShieldCheck, FileText,
  Database, BrainCircuit, Server, Cpu, Terminal, Cloud, BarChart3, Trophy, Award
} from "lucide-react";
import { useSmoothScroll, useCardSpotlight, ScrollProgress, Grain, Cursor, PixelBots, Words } from "./effects";
import { SkillIcon, LeetCodeIcon } from "./skillIcons";
import "./style.css";

const EMAIL = "nagraleaaryan85@gmail.com";
const PHONE = "+91-9579289668";
const RESUME = "/AaryanNagraleResume-AI.pdf";
const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/aaryan-nagrale-2206b7245",
  github: "https://github.com/Aaryan10-11",
  leetcode: "https://leetcode.com/u/Aaryan_00/"
};
const NAV = ["About", "Experience", "Projects", "Skills", "Awards", "Contact"];

/* Real brand logos (Simple Icons CDN), shown in their own colours on a light tile. */
const logo = slug => `https://cdn.simpleicons.org/${slug}`;

const featured = {
  icon: ShieldCheck, tag: "Agentic AI · Security", year: "2026",
  title: "Autonomous Cybersecurity Agent",
  summary: "Type a security task in plain English. The agent plans it with LLMs and RAG, waits for a person to approve each step, then runs the tools asynchronously.",
  points: [
    "Several LLMs with RAG and contextual memory plan each task",
    "Human-in-the-loop approval before any tool runs",
    "FastAPI, Celery and Redis for asynchronous orchestration"
  ],
  stack: ["LangChain", "RAG", "FastAPI", "Celery", "Redis", "Multi-agent"],
  video: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/preview",
  link: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/view",
  linkLabel: "Open the demo in Google Drive"
};

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Awards", "Contact"];

const projects = [
  {
    icon: Code2, tag: "Developer tools", year: "2026", title: "CodePilot AI",
    summary: "A coding assistant where three agents generate, debug and review code, grounded in the project's own source.",
    diagram: { input: "Repository", core: "Tree‑sitter + Qdrant", outputs: ["Context agent", "Solver agent", "Reviewer agent"] },
    stack: ["Tree-sitter", "Qdrant", "FastAPI", "VS Code extension"],
    link: "https://github.com/Aaryan10-11/Codepilot-AI"
  },
  {
    icon: FileText, tag: "Generative AI", year: "2026", title: "AI Resume Auto-Tailor",
    summary: "Paste a job description next to your .docx resume. Mistral AI finds the ATS keyword gaps and returns a rewrite in the original formatting.",
    diagram: { input: "Resume + job post", core: "Mistral AI", outputs: ["Keyword gaps", "Project ideas", "Tailored .docx"] },
    stack: ["Streamlit", "Mistral AI", "python-docx"],
    link: "https://github.com/Aaryan10-11/Resume-Tailoring-Agent"
  },
  {
    icon: Database, tag: "Document automation", year: "2026", title: "The Bookable Payable",
    summary: "A fully local pipeline that turns supplier PDFs into ERP-ready payables and checks every gross total before writing it.",
    diagram: { input: "Supplier PDF", core: "Tesseract OCR", outputs: ["Master-data match", "ERP total check", "JSON per document"] },
    stack: ["Python", "Tesseract OCR", "PDF parsing"],
    link: "https://github.com/Aaryan10-11/Bookable-Payable"
  }
];

const skillGroups = [
  { title: "AI and GenAI", icon: BrainCircuit, items: [["LangChain", "langchain"], ["LangGraph", "langgraph"], ["Hugging Face", "huggingface"], ["Ollama", "ollama"], ["Mistral AI", "mistralai"], ["Agentic AI"], ["LLMs"], ["RAG"], ["Multi-agent systems"], ["Prompt engineering"], ["Local LLMs"]] },
  { title: "Backend and APIs", icon: Server, items: [["Python", "python"], ["FastAPI", "fastapi"], ["Celery", "celery"], ["Redis", "redis"], ["Streamlit", "streamlit"], ["REST APIs"], ["Async Python"]] },
  { title: "Data and cloud", icon: Database, items: [["MySQL", "mysql"], ["Qdrant", "qdrant"], ["SQL"], ["Vector databases"], ["AWS"]] },
  { title: "Tools", icon: Terminal, items: [["Git", "git"], ["GitHub", "github"], ["Docker", "docker"], ["Testing and debugging"]] },
  { title: "CS fundamentals", icon: Cpu, items: [["Data structures"], ["Algorithms"], ["Operating systems"], ["DBMS"], ["OOP"]] }
];

const awards = [
  {
    icon: Trophy, badge: "2nd place", meta: "National final · 2025",
    title: "Smart India Hackathon 2025",
    text: "Placed 2nd with Team Sentinels at the software edition grand finale.",
    img: "/milestones/sih-2025.jpeg", alt: "Aaryan and teammates at the Smart India Hackathon 2025 final", pos: "center 60%"
  },
  {
    icon: Award, badge: "2nd place", meta: "AICTE IDE Bootcamp · Rajkot",
    title: "ParKar idea pitch",
    text: "Pitched ParKar at the AICTE Innovation, Design and Entrepreneurship Bootcamp and took 2nd place.",
    img: "/milestones/parakar.jpeg", alt: "Team holding the AICTE IDE Bootcamp trophy", pos: "center 35%"
  },
  {
    icon: Code2, badge: "100+ solved", meta: "LeetCode · practice",
    title: "Problem solving",
    text: "Over 100 problems solved on LeetCode, covering data structures and algorithms.",
    img: "/milestones/leetcode.png", alt: "Aaryan's LeetCode profile page", pos: "left top",
    href: SOCIAL.leetcode
  }
];

const certifications = [
  { icon: Cloud, title: "AWS Cloud Practitioner Essentials", issuer: "AWS Skill Builder", link: "https://drive.google.com/file/d/1bzNChF5yashBRKft9QotbtF2Z25iJxJi/view?usp=drive_link" },
  { icon: Terminal, title: "MERN Stack Training", issuer: "Edunet Foundation", link: "https://drive.google.com/file/d/1HEGniQnjgHfo6lqKEz_PrmXSFlA1vbx3/view?usp=drive_link" },
  { icon: BarChart3, title: "Data Visualization with Power BI", issuer: "Great Learning", link: "https://drive.google.com/file/d/1NY3sfVWOL4qvEavKSJ1bSAd8JLE7yDuY/view?usp=sharing" }
];

const education = [
  { years: "2022 – 2026", title: "B.E. Information Technology", place: "Zeal College of Engineering and Research, Pune", score: "CGPA 8.42" },
  { years: "2022", title: "HSC (12th), Science", place: "Gandhigram Junior College, Wardha", score: "88.67%" },
  { years: "2020", title: "SSC (10th)", place: "Sunshine High School, Wardha", score: "90.20%" }
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme(t => (t === "dark" ? "light" : "dark"))];
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

function SectionHead({ label, title, children }) {
  return (
    <div className="section-head">
      <p className="kicker">{label}</p>
      <h2>{title}</h2>
      {children && <p className="lede">{children}</p>}
    </div>
  );
}

/* Input → core → three lanes, with pulses running along the lines.
   Lines are drawn in the box's real pixel size so the pulse keeps its shape. */
function Diagram({ input, core, outputs }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  const col = w * 0.7 / 3, gap = w * 0.15;          /* 3 columns of 70%, 2 gaps of 15% */
  const a = col, b = col + gap, c = 2 * col + gap, d = 2 * col + 2 * gap, m = (c + d) / 2;
  const ys = [h / 6, h / 2, (5 * h) / 6];
  const paths = w ? [`M${a} ${h / 2} L${b} ${h / 2}`, ...ys.map(y => `M${c} ${h / 2} C${m} ${h / 2} ${m} ${y} ${d} ${y}`)] : [];
  return (
    <div className="diagram" role="img" aria-label={`${input} goes to ${core}, then ${outputs.join(", ")}`}>
      <div className="dg-grid" ref={ref}>
        <svg viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
          {paths.map((p, i) => <path key={i} d={p} className="dg-line" />)}
          {paths.map((p, i) => (
            <path key={`p${i}`} d={p} pathLength="100" className="dg-pulse"
              style={{ animationDelay: `${i === 0 ? 0 : 0.9 + i * 0.12}s` }} />
          ))}
        </svg>
        <div className="dg-node dg-in" style={{ gridRow: 2, gridColumn: 1 }}>{input}</div>
        <div className="dg-node dg-core" style={{ gridRow: 2, gridColumn: 3 }}>{core}</div>
        {outputs.map((o, i) => <div key={o} className="dg-node" style={{ gridRow: i + 1, gridColumn: 5 }}>{o}</div>)}
      </div>
    </div>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map(n => n.toLowerCase()));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${EMAIL}`; }
  };

  const FIcon = featured.icon;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`topbar${scrolled || menuOpen ? " scrolled" : ""}`}>
        <div className="wrap topbar-inner">
          <a className="brand" href="#top" aria-label="Aaryan Nagrale, back to top">
            <span className="brand-mark">AN</span>
            <span className="brand-name">Aaryan Nagrale</span>
          </a>
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary">
            {NAV.map(item => {
              const id = item.toLowerCase();
              return <a key={item} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenuOpen(false)}>{item}</a>;
            })}
          </nav>
          <div className="top-actions">
            <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="btn btn-primary btn-sm" href={RESUME} download>Résumé <Download size={16} /></a>
            <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy enter">
              <p className="status"><span className="dot" /> Open to AI and backend roles · Pune or remote</p>
              <h1>Aaryan Nagrale</h1>
              <p className="hero-role">AI and backend engineer</p>
              <p className="hero-lede">
                I build LLM agents and the Python services that run them. From February to August 2026 I was an AI
                software intern at the Government of India (PMO), and I placed 2nd at the Smart India Hackathon 2025 national final.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#projects">See my projects <ArrowRight size={18} /></a>
                <a className="btn btn-ghost" href={RESUME} download>Download résumé <Download size={17} /></a>
              </div>
              <ul className="hero-links">
                <li><a className="ulink" href={SOCIAL.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></li>
                <li><a className="ulink" href={SOCIAL.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a></li>
                <li><a className="ulink" href={SOCIAL.leetcode} target="_blank" rel="noreferrer"><Code2 size={17} /> LeetCode</a></li>
              </ul>
            </div>
            <div className="portrait enter-late">
              <img src="/profile.jpg" alt="Aaryan Nagrale in a dark suit, arms crossed" width="480" height="600" />
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap">
            <SectionHead label="About" title="Backend engineering for AI products" />
            <div className="about-grid">
              <div className="about-text">
                <p>I graduated in 2026 with a B.E. in Information Technology from Zeal College of Engineering and Research, Pune. I like the part of AI work that happens after the demo: agents that call tools safely, retrieval that cites real data, and APIs that stay up.</p>
                <p>I keep my fundamentals in shape with data structures and algorithms practice, over 100 LeetCode problems so far.</p>
                <ul className="facts">
                  <li><span>Roles</span>AI engineer, Python backend engineer, software engineer</li>
                  <li><span>Start</span>Full-time, 2026</li>
                  <li><span>Location</span>Pune, India · open to remote</li>
                </ul>
              </div>
              <div className="card edu">
                <p className="card-label"><GraduationCap size={17} /> Education</p>
                {education.map(e => (
                  <div className="edu-row" key={e.title}>
                    <span className="edu-years">{e.years}</span>
                    <div><strong>{e.title}</strong><span>{e.place}</span></div>
                    <b>{e.score}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="wrap">
            <SectionHead label="Experience" title="AI software internship at the Government of India" />
            <article className="card job">
              <div className="job-meta">
                <span className="job-dates">Feb 2026 – Aug 2026</span>
                <span className="job-type">Internship</span>
              </div>
              <div className="job-main">
                <h3>Software Developer Intern (AI)</h3>
                <p className="job-org">Government of India · Prime Minister's Office (PMO)</p>
                <ul>
                  <li>Built AI cybersecurity workflows in which LLMs read natural-language tasks and automate penetration-testing operations.</li>
                  <li>Wrote backend features in Python and FastAPI to run those workflows securely and at scale.</li>
                  <li>Designed and tested agentic workflows, prompt strategies and automation pipelines for security use cases.</li>
                  <li>Worked with cross-functional teams to fit the AI tools into real operational workflows.</li>
                </ul>
                <div className="chips">{["Python", "FastAPI", "LLMs", "Agentic AI", "Cybersecurity", "Automation"].map(s => <span key={s}>{s}</span>)}</div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="wrap">
            <SectionHead label="Projects" title="Projects in agents, retrieval and document automation" />
            <article className="card project-featured">
              <div className="pf-copy">
                <div className="project-top">
                  <span className="project-icon"><FIcon size={18} /></span>
                  <span className="project-tag">{featured.tag}</span>
                  <span className="project-year">{featured.year}</span>
                </div>
                <h3>{featured.title}</h3>
                <p className="project-summary">{featured.summary}</p>
                <ul className="ticks">{featured.points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
                <div className="chips">{featured.stack.map(s => <span key={s}>{s}</span>)}</div>
                <a className="ulink ulink-strong" href={featured.link} target="_blank" rel="noreferrer">{featured.linkLabel} <ArrowUpRight size={16} /></a>
              </div>
              <div className="demo">
                <div className="demo-bar">
                  <span className="demo-dot" />Demo video
                </div>
                <div className="demo-video">
                  <iframe
                    src={featured.video}
                    title="Demo video of the Autonomous Cybersecurity Agent"
                    loading="lazy"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                </div>
              </div>
            </article>

            <div className="project-grid">
              {projects.map(p => {
                const Icon = p.icon;
                return (
                  <a className="card project" key={p.title} href={p.link} target="_blank" rel="noreferrer">
                    <Diagram {...p.diagram} />
                    <div className="project-body">
                      <div className="project-top">
                        <span className="project-icon"><Icon size={18} /></span>
                        <span className="project-tag">{p.tag}</span>
                        <span className="project-year">{p.year}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p className="project-summary">{p.summary}</p>
                      <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                      <span className="project-link">View the code on GitHub <ArrowUpRight size={16} /></span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <SectionHead label="Skills" title="Languages, frameworks and tools I use" />
            <div className="skills">
              {skillGroups.map(g => {
                const Icon = g.icon;
                return (
                  <div className="card skill" key={g.title}>
                    <p className="card-label"><Icon size={17} /> {g.title}</p>
                    <ul className="skill-list">
                      {g.items.map(([name, slug]) => (
                        <li key={name} className={slug ? "has-logo" : ""}>
                          {slug && <span className="logo-tile"><img src={logo(slug)} alt="" width="16" height="16" loading="lazy" /></span>}
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="awards">
          <div className="wrap">
            <SectionHead label="Awards" title="Hackathon results, practice and certifications" />
            <div className="awards">
              {awards.map(w => {
                const Icon = w.icon;
                const Tag = w.href ? "a" : "article";
                const linkProps = w.href ? { href: w.href, target: "_blank", rel: "noreferrer" } : {};
                return (
                  <Tag className={`card award${w.href ? " award-link" : ""}`} key={w.title} {...linkProps}>
                    <div className="award-img">
                      <img src={w.img} alt={w.alt} loading="lazy" style={{ objectPosition: w.pos || "center" }} />
                      <span className="award-badge"><Icon size={14} />{w.badge}</span>
                    </div>
                    <div className="award-body">
                      <span className="award-meta">{w.meta}</span>
                      <h3>{w.title}</h3>
                      <p>{w.text}</p>
                      {w.href && <span className="award-more">View profile <ArrowUpRight size={16} /></span>}
                    </div>
                  </Tag>
                );
              })}
            </div>
            <h3 className="sub-head">Certifications</h3>
            <div className="certs">
              {certifications.map(c => {
                const Icon = c.icon;
                return (
                  <a className="cert" key={c.title} href={c.link} target="_blank" rel="noreferrer">
                    <span className="cert-icon"><Icon size={18} /></span>
                    <span className="cert-text"><strong>{c.title}</strong><small>{c.issuer}</small></span>
                    <span className="cert-view">View certificate <ArrowUpRight size={16} /></span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap">
            <div className="card contact-card">
              <p className="kicker">Contact</p>
              <h2>Email me about AI and backend roles</h2>
              <p className="lede">Send the role and a link to the job post. Email reaches me fastest.</p>
              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${EMAIL}`}><Mail size={18} /> Email Aaryan</a>
                <button className="btn btn-ghost" onClick={copyEmail}>{copied ? <><Check size={17} /> Address copied</> : <><Copy size={17} /> Copy email address</>}</button>
              </div>
              <ul className="contact-meta">
                <li><Mail size={16} /> {EMAIL}</li>
                <li><a className="ulink" href={`tel:${PHONE.replace(/-/g, "")}`}><Phone size={16} /> {PHONE}</a></li>
                <li><MapPin size={16} /> Pune, India</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© 2026 Aaryan Nagrale</span>
          <ul>
            <li><a className="ulink" href={SOCIAL.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="ulink" href={SOCIAL.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="ulink" href={SOCIAL.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
            <li><a className="ulink" href="#top">Back to top</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
