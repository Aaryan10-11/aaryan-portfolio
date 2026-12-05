import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone,
  Menu, X, Code2, Copy, Check, Trophy, Award, Play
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

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Awards", "Contact"];

const projects = [
  {
    title: "Autonomous Cybersecurity Agent",
    text: "Turns a plain-English security request into a plan, waits for a person to approve each step, then runs the tools. Built with LangChain, RAG, several LLMs and contextual memory.",
    stack: ["LangChain", "RAG", "FastAPI", "Celery", "Redis"],
    video: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/preview",
    link: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/view",
    linkLabel: "Watch the demo"
  },
  {
    title: "CodePilot AI",
    text: "Multi-agent coding assistant. Context, Solver and Reviewer agents work over code indexed with Tree-sitter and Qdrant, with a VS Code extension for debugging and DSA practice.",
    stack: ["Tree-sitter", "Qdrant", "FastAPI", "RAG", "VS Code"],
    link: "https://github.com/Aaryan10-11/Codepilot-AI"
  },
  {
    title: "AI Resume Auto-Tailor",
    text: "Streamlit app that compares a .docx résumé with a job description using Mistral AI, flags missing ATS keywords, rewrites it and returns a .docx with the formatting intact.",
    stack: ["Streamlit", "Mistral AI", "python-docx"],
    link: "https://github.com/Aaryan10-11/Resume-Tailoring-Agent"
  },
  {
    title: "The Bookable Payable",
    text: "Fully local pipeline that reads supplier PDFs with Tesseract OCR, extracts every payable, matches values to master data and checks totals against the ERP before writing JSON.",
    stack: ["Python", "Tesseract OCR", "PDF parsing", "Validation"],
    link: "https://github.com/Aaryan10-11/Bookable-Payable"
  }
];

const skillGroups = [
  { title: "AI", wide: true, items: ["Agentic AI", "LLMs", "RAG", "LangChain", "LangGraph", "Multi-agent systems", "Prompt engineering", "Hugging Face", "Ollama", "Local LLMs"] },
  { title: "Backend", items: ["Python", "FastAPI", "REST APIs", "Async Python", "Celery", "Redis"] },
  { title: "Data and cloud", items: ["SQL", "MySQL", "Vector databases", "AWS"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker", "VS Code", "Testing and debugging"] },
  { title: "CS fundamentals", items: ["Data structures", "Algorithms", "Operating systems", "DBMS", "OOP"] }
];

const awards = [
  {
    icon: Trophy, badge: "2nd place", meta: "National final · 2025", title: "Smart India Hackathon",
    text: "Placed 2nd with Team Sentinels at the software edition grand finale.",
    img: "/milestones/sih-2025.jpeg", alt: "Aaryan and teammates at the Smart India Hackathon 2025 final", pos: "center 60%"
  },
  {
    icon: Award, badge: "2nd place", meta: "AICTE IDE Bootcamp · Rajkot", title: "ParKar idea pitch",
    text: "Pitched ParKar at the AICTE Innovation, Design and Entrepreneurship Bootcamp.",
    img: "/milestones/parakar.jpeg", alt: "Team holding the AICTE IDE Bootcamp trophy", pos: "center 35%"
  },
  {
    icon: Code2, badge: "100+ solved", meta: "LeetCode · practice", title: "Problem solving",
    text: "Over 100 LeetCode problems in data structures and algorithms.",
    img: "/milestones/leetcode.png", alt: "Aaryan's LeetCode profile page", pos: "left top", href: SOCIAL.leetcode
  }
];

const certifications = [
  { title: "AWS Cloud Practitioner Essentials", issuer: "AWS Skill Builder", link: "https://drive.google.com/file/d/1bzNChF5yashBRKft9QotbtF2Z25iJxJi/view?usp=drive_link" },
  { title: "MERN Stack Training", issuer: "Edunet Foundation", link: "https://drive.google.com/file/d/1HEGniQnjgHfo6lqKEz_PrmXSFlA1vbx3/view?usp=drive_link" },
  { title: "Data Visualization with Power BI", issuer: "Great Learning", link: "https://drive.google.com/file/d/1NY3sfVWOL4qvEavKSJ1bSAd8JLE7yDuY/view?usp=sharing" }
];

const education = [
  { year: "2022–26", title: "B.E. Information Technology", place: "Zeal College of Engineering and Research, Pune", score: "CGPA 8.42" },
  { year: "2022", title: "12th, HSC Science", place: "Gandhigram Junior College, Wardha", score: "88.67%" },
  { year: "2020", title: "10th, SSC", place: "Sunshine High School, Wardha", score: "90.20%" }
];

const pad = n => String(n).padStart(2, "0");

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = NAV.map(n => document.getElementById(n.toLowerCase())).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach(el => io.observe(el));
    // The last section is short, so mark it active once the page bottom is reached.
    const onScroll = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);
  return active;
}

/* Fade sections up once as they enter. Content stays visible without JS. */
function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(".reveal");
    document.querySelectorAll(".stagger").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--i", i)));
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) {
        const el = e.target;
        el.classList.add("in");
        io.unobserve(el);
        setTimeout(() => el.classList.add("done"), 2200);
      } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Label({ n, children }) {
  return <p className="label"><span>{pad(n)} /</span> {children}<i /></p>;
}

function App() {
  const active = useActiveSection();
  useReveal();
  useSmoothScroll();
  useCardSpotlight();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${EMAIL}`; }
  };

  return (
    <>
      <div className="bg" aria-hidden="true" />
      <PixelBots />
      <Grain />
      <ScrollProgress />
      <Cursor />

      <header className="nav-wrap">
        <nav className={open ? "nav open" : "nav"} aria-label="Main">
          <a className="mono-logo" href="#home" aria-label="Aaryan Nagrale, back to top">AN</a>
          <span className="nav-sep" />
          <ul className="nav-links">
            {NAV.map(n => {
              const id = n.toLowerCase();
              return (
                <li key={n}>
                  <a href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{n}</a>
                </li>
              );
            })}
          </ul>
          <span className="nav-sep" />
          <a className="pill pill-sm" href={RESUME} download>Résumé <Download size={13} /></a>
          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="hero-status"><b /> Open to AI and backend roles · Pune or remote</p>
          <h1>
            <span className="h1-first" aria-label="Aaryan">
              {"Aaryan".split("").map((c, i) => <span key={i} aria-hidden="true" style={{ "--i": i }}>{c}</span>)}
            </span>
            <span className="h1-last" aria-label="Nagrale">
              {"Nagrale".split("").map((c, i) => <span key={i} aria-hidden="true" style={{ "--i": i + 4 }}>{c}</span>)}
            </span>
          </h1>
          <p className="hero-lede">
            AI and backend engineer building LLM agents and the Python services
            behind them, with FastAPI, LangChain and RAG.
          </p>
          <div className="hero-cta">
            <a className="pill" href="#projects">See my projects ({projects.length}) <ArrowUpRight size={15} className="accent" /></a>
            <a className="pill" href={RESUME} download><Download size={15} className="accent" /> Download résumé</a>
          </div>
          <ul className="hero-social">
            <li><a href={SOCIAL.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight className="hs-arrow" size={13} /></a></li>
            <li><a href={SOCIAL.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight className="hs-arrow" size={13} /></a></li>
            <li><a href={SOCIAL.leetcode} target="_blank" rel="noreferrer"><LeetCodeIcon size={15} /> LeetCode <ArrowUpRight className="hs-arrow" size={13} /></a></li>
          </ul>
        </section>

        <section className="section" id="about">
          <div className="wrap split reveal">
            <div className="split-head">
              <Label n={1}>about.me</Label>
              <Words text="About" />
              <p className="cap">AI systems meet backend engineering.</p>
              <div className="portrait"><img src="/profile.jpg" alt="Portrait of Aaryan Nagrale" /></div>
            </div>
            <div className="card about-card">
              <p className="lead">
                I'm a 2026 B.E. Information Technology graduate from Zeal College of Engineering
                and Research, Pune. I build practical software, mostly where AI systems meet
                backend engineering.
              </p>
              <p>
                At my Government of India internship with the PMO, I built AI-powered
                cybersecurity workflows with Python, FastAPI and LLMs. Outside work I build my own
                projects to learn agents, retrieval and developer tools properly.
              </p>
              <p>
                I placed 2nd at the Smart India Hackathon 2025 national final and keep sharp on
                LeetCode with 100+ problems solved.
              </p>
              <ul className="edu stagger">
                {education.map(e => (
                  <li key={e.title}>
                    <span className="edu-year">{e.year}</span>
                    <span className="edu-main"><strong>{e.title}</strong><small>{e.place}</small></span>
                    <span className="edu-score">{e.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap reveal">
            <Label n={2}>tech.stack</Label>
            <Words text="Tools I build with" />
            <div className="skills stagger">
              {skillGroups.map(g => (
                <div className={`card skill${g.wide ? " skill-wide" : ""}`} key={g.title}>
                  <h3 className="dot-head">{g.title}</h3>
                  <ul className="chips">{g.items.map(s => <li key={s}><SkillIcon name={s} />{s}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-band">
          <div className="wrap">
            <div className="card quote reveal">
              <p className="label-mono">curiosity // shipping</p>
              <blockquote>"The model thinks. The machine ships."</blockquote>
              <p className="quote-by">How I approach building</p>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="wrap split reveal">
            <div className="split-head">
              <Label n={3}>work.history</Label>
              <Words text="Experience" />
              <p className="cap">Where I put AI to work on real operations.</p>
            </div>
            <ol className="timeline">
              <li className="card job">
                <p className="job-date">Feb 2026 – Aug 2026</p>
                <h3>Software Developer Intern (AI)</h3>
                <p className="job-org">Government of India · PMO</p>
                <ul className="job-points stagger">
                  <li>Built AI-powered cybersecurity workflows that use LLMs to understand natural-language tasks and automate penetration-testing operations.</li>
                  <li>Wrote backend features in Python and FastAPI for secure, scalable execution of AI workflows.</li>
                  <li>Developed and tested agentic workflows, prompt-engineering strategies and automation pipelines for security use cases.</li>
                  <li>Worked with cross-functional teams to integrate AI tools into real operational workflows.</li>
                </ul>
                <ul className="chips chips-sm">{["Python", "FastAPI", "LLMs", "Agentic AI", "Cybersecurity"].map(s => <li key={s}>{s}</li>)}</ul>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="wrap reveal">
            <Label n={4}>selected.work</Label>
            <Words text="Selected work" />
            <div className="projects stagger">
              {projects.map((p, i) => (
                <article className={`card project${p.video ? " project-feature" : ""}`} key={p.title}>
                  <span className="project-ghost" aria-hidden="true">{pad(i + 1)}</span>
                  <div className="project-main">
                    <span className="project-num">{pad(i + 1)}</span>
                    <div className="project-copy">
                      <h3><a href={p.link} target="_blank" rel="noreferrer" className="stretch">{p.title}</a></h3>
                      <p>{p.text}</p>
                      <ul className="chips chips-sm">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
                    </div>
                    <span className="project-arrow" aria-hidden="true">
                      {p.video ? <Play size={16} /> : <ArrowUpRight size={18} />}
                    </span>
                  </div>
                  {p.video && (
                    <div className="demo">
                      <iframe
                        src={p.video}
                        title="Demo video of the Autonomous Cybersecurity Agent"
                        loading="lazy"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="awards">
          <div className="wrap reveal">
            <Label n={5}>recognition</Label>
            <Words text="Awards and certifications" />
            <div className="awards stagger">
              {awards.map(w => {
                const Icon = w.icon;
                const Tag = w.href ? "a" : "article";
                const extra = w.href ? { href: w.href, target: "_blank", rel: "noreferrer" } : {};
                return (
                  <Tag className={`card award${w.href ? " award-link" : ""}`} key={w.title} {...extra}>
                    <div className="award-img">
                      <img src={w.img} alt={w.alt} loading="lazy" style={{ objectPosition: w.pos }} />
                      <span className="award-badge"><Icon size={13} />{w.badge}</span>
                    </div>
                    <div className="award-body">
                      <p className="award-meta">{w.meta}</p>
                      <h3>{w.title}</h3>
                      <p>{w.text}</p>
                      {w.href && <span className="award-more">View profile <ArrowUpRight size={15} /></span>}
                    </div>
                  </Tag>
                );
              })}
            </div>
            <ul className="certs card">
              {certifications.map(c => (
                <li key={c.title}>
                  <a href={c.link} target="_blank" rel="noreferrer">
                    <span className="cert-text"><strong>{c.title}</strong><small>{c.issuer}</small></span>
                    <span className="cert-view">View certificate <ArrowUpRight size={14} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap">
            <div className="card contact reveal">
              <Label n={6}>get.in.touch</Label>
              <Words text="Have a good problem? Let's build it." />
              <p className="contact-text">
                I'm open to AI engineering, Python and backend roles, and I'm always up for a
                collaboration: open-source work, hackathons or an AI side project worth building
                together. Send me the job post, the idea or the repo, and I'll reply by email.
              </p>
              <div className="contact-cta">
                <a className="pill pill-accent" href={`mailto:${EMAIL}`}><Mail size={15} /> Email Aaryan</a>
                <button className="pill" onClick={copyEmail} type="button">
                  {copied ? <><Check size={15} className="accent" /> Copied</> : <><Copy size={15} className="accent" /> Copy email address</>}
                </button>
              </div>
              <ul className="contact-links">
                <li><a href={SOCIAL.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn <ArrowUpRight size={12} /></a></li>
                <li><a href={SOCIAL.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={12} /></a></li>
                <li><a href={SOCIAL.leetcode} target="_blank" rel="noreferrer"><LeetCodeIcon size={14} /> LeetCode <ArrowUpRight size={12} /></a></li>
              </ul>
              <p className="contact-meta">
                <span><Mail size={14} /> {EMAIL}</span>
                <a href={`tel:${PHONE}`}><Phone size={14} /> {PHONE}</a>
                <span><MapPin size={14} /> Pune, India</span>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© 2026 Aaryan Nagrale</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
