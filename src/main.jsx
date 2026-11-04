import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  Menu, X, Sun, Moon, Trophy, Code2, GraduationCap, BriefcaseBusiness,
  BrainCircuit, Database, Server, ShieldCheck, Terminal,
  ExternalLink, CheckCircle2, Cpu, Cloud, Award, GitBranch, FileText, BarChart3
} from "lucide-react";
import "./style.css";

const EMAIL = "nagraleaaryan85@gmail.com";
const PHONE = "+91-9579289668";
const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/aaryan-nagrale-2206b7245",
  github: "https://github.com/Aaryan10-11",
  leetcode: "https://leetcode.com/u/Aaryan_00/"
};

const projects = [
  {
    number: "01", year: "2026", title: "AI-Powered Autonomous Cybersecurity Agent",
    subtitle: "Agentic security workflows, from natural language to controlled execution.",
    description: "An autonomous penetration-testing agent that interprets natural-language requests and orchestrates security workflows. Built with LangChain, RAG, multiple LLMs, contextual memory and human-in-the-loop approvals.",
    stack: ["LangChain", "RAG", "FastAPI", "Celery", "Redis", "Multi-agent"],
    icon: <ShieldCheck size={20} />, kind: "security",
    caption: "AUTONOMOUS SECURITY",
    proof: "Planning · asynchronous orchestration · human approval",
    link: "https://drive.google.com/file/d/1r_rZ4NfFRohncgpyOi1PRODY2cDuIL4H/view?usp=sharing"
  },
  {
    number: "02", year: "2026", title: "CodePilot AI — Multi-Agent Coding Assistant",
    subtitle: "Context, Solver and Reviewer agents working together.",
    description: "A coding assistant for code generation, debugging and review. Tree-sitter and Qdrant index source code so retrieval is grounded in project context; a VS Code extension supports DSA problem solving and debugging.",
    stack: ["Tree-sitter", "Qdrant", "FastAPI", "LLMs", "VS Code", "RAG"],
    icon: <Code2 size={20} />, kind: "code",
    caption: "CODE INTELLIGENCE",
    proof: "Code intelligence · retrieval · multi-agent review",
    link: "https://github.com/Aaryan10-11/Codepilot-AI"
  },
  {
    number: "03", year: "2026", title: "AI Resume Auto-Tailor",
    subtitle: "ATS-ready resumes, tailored to any job description.",
    description: "A Streamlit application that reads your .docx resume, analyzes it against a pasted job description with Mistral AI, and proposes ATS keyword-gap fixes, project suggestions and a full rewrite — returning a format-preserving .docx download.",
    stack: ["Streamlit", "Mistral AI", "python-docx", "Prompt engineering"],
    icon: <FileText size={20} />, kind: "ai",
    caption: "RESUME INTELLIGENCE",
    proof: "ATS gap analysis · format-preserving rewrite",
    link: "https://github.com/Aaryan10-11/Resume-Tailoring-Agent"
  },
  {
    number: "04", year: "2026", title: "The Bookable Payable",
    subtitle: "Supplier PDFs → ERP-ready autodrafts, fully local.",
    description: "A fully local pipeline that classifies supplier PDFs and turns them into structured payable records. Tesseract OCR extracts 0..N payables per file, values resolve against master data, and gross totals are validated against a sealed ERP oracle before one JSON is written per document.",
    stack: ["Python", "Tesseract OCR", "PDF parsing", "Master data", "Validation"],
    icon: <Database size={20} />, kind: "document",
    caption: "DOCUMENT AUTOMATION",
    proof: "Local OCR · 0..N payables · ERP validation",
    link: "https://github.com/Aaryan10-11/Bookable-Payable"
  }
];

const skillGroups = [
  { title: "AI & GenAI", icon: <BrainCircuit />, skills: ["Agentic AI", "LLMs", "RAG", "Prompt engineering", "Multi-agent systems", "LangChain", "LangGraph", "Hugging Face", "Ollama", "Local LLMs"] },
  { title: "Backend & APIs", icon: <Server />, skills: ["Python", "FastAPI", "REST APIs", "Async Python", "Celery", "Redis", "Exception handling"] },
  { title: "Databases & Cloud", icon: <Database />, skills: ["SQL", "MySQL", "Vector databases", "AWS"] },
  { title: "CS Fundamentals", icon: <Cpu />, skills: ["Data structures", "Algorithms", "Operating systems", "DBMS", "OOP"] },
  { title: "Tools & Practices", icon: <Terminal />, skills: ["Git", "GitHub", "Docker", "Testing & debugging", "Code documentation", "VS Code"] }
];

const certifications = [
  {
    icon: <Cloud />, title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Skill Builder", note: "Cloud fundamentals",
    link: "https://drive.google.com/file/d/1bzNChF5yashBRKft9QotbtF2Z25iJxJi/view?usp=drive_link"
  },
  {
    icon: <Terminal />, title: "MERN Stack Training",
    issuer: "Edunet Foundation", note: "Full-stack web development",
    link: "https://drive.google.com/file/d/1HEGniQnjgHfo6lqKEz_PrmXSFlA1vbx3/view?usp=drive_link"
  },
  {
    icon: <BarChart3 />, title: "Data Visualization with Power BI",
    issuer: "Great Learning", note: "Data visualization · Dashboards",
    link: "https://drive.google.com/file/d/1NY3sfVWOL4qvEavKSJ1bSAd8JLE7yDuY/view?usp=sharing"
  }
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [copied, setCopied] = useState(false);

  const nav = ["About", "Experience", "Projects", "Skills", "Achievements", "Certifications", "Contact"];
  const visibleProjects = activeFilter === "All" ? projects :
    projects.filter(p => p.kind === activeFilter.toLowerCase());

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = `mailto:${EMAIL}`; }
  };

  return (
    <div className={dark ? "site dark" : "site light"}>
      <header className="topbar">
        <a className="brand" href="#home">Nagrale<span>/</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="button button-small button-lime" href="/AaryanNagraleResume-AI.pdf" download>
            Resume <Download size={14} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-backdrop" />
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse" /> AI & BACKEND DEVELOPER <span className="eyebrow-line" /></div>
              <h1>Aaryan<br /><span>Nagrale</span><i>/</i></h1>
              <h2>Building the systems behind intelligent products.</h2>
              <p className="hero-description">I build AI agents, backend systems and real-world applications. My work sits at the intersection of Generative AI, cybersecurity, retrieval systems and scalable software.</p>
              <div className="hero-buttons">
                <a className="button button-lime" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-outline" href="#contact">Let’s talk <Mail size={16} /></a>
              </div>
              <div className="social-row">
                <span><MapPin size={14} /> Pune, India</span>
                <span className="available"><span className="pulse" /> Open to opportunities</span>
                <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
                <a href={SOCIAL.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
                <a href={SOCIAL.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 size={17} /></a>
                <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={17} /></a>
              </div>
            </div>
            <aside className="hero-facts">
              <div className="fact-head"><span className="mini-label">PLAYER PROFILE</span><span className="status"><span className="pulse" /> AVAILABLE</span></div>
              <div className="hero-photo"><img src="/profile.jpg" alt="Aaryan Nagrale" /><span className="hero-photo-tag">PUNE, IN</span></div>
              <div className="fact"><BriefcaseBusiness /><div><small>Most recent role</small><strong>Software Developer Intern (AI)</strong><span>Government of India (PMO) · Feb–Aug 2026</span></div></div>
              <div className="fact"><Trophy /><div><small>National achievement</small><strong>2nd Rank · SIH 2025</strong><span>Smart India Hackathon national final</span></div></div>
              <div className="fact"><Code2 /><div><small>Problem solving</small><strong>100+ LeetCode problems</strong><span>Data structures & algorithms</span></div></div>
              <div className="fact"><GraduationCap /><div><small>Education</small><strong> B.E. Information Technology</strong><span>CGPA 8.42 · Zeal College, Pune</span></div></div>
            </aside>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
          <span className="hero-index">01 / 07</span>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading"><span>01 — PROFILE</span><h2>Curiosity, then <em>execution.</em></h2></div>
          <div className="about-grid">
            <div className="about-intro panel">
              <span className="mini-label">A LITTLE ABOUT ME</span>
              <h3>Turning ideas into<br /><em>working systems.</em></h3>
              <p>I’m a 2026 B.E. Information Technology graduate from Zeal College of Engineering and Research, Pune. I enjoy building practical software, especially where AI systems meet backend engineering.</p>
              <p>During my Government of India internship, I worked on AI-powered cybersecurity workflows using Python, FastAPI and LLMs. Outside that, I build independent projects to explore agents, RAG and developer tools.</p>
              <div className="about-tags"><span>Fast learner</span><span>Team player</span><span>Problem solver</span></div>
            </div>
            <div className="about-quote panel">
              <div className="quote-mark">“</div>
              <p>The model thinks.<br />The machine <em>ships.</em></p>
              <span>MY APPROACH TO BUILDING</span>
              <div className="quote-code">while (curiosity) {'{'}<br />&nbsp;&nbsp;build();<br />&nbsp;&nbsp;learn();<br />&nbsp;&nbsp;improve();<br />{'}'}</div>
            </div>
            <div className="education-card panel">
              <span className="mini-label">EDUCATION</span>
              <div className="education-item"><span className="edu-year">2022—26</span><div><strong>B.E. — Information Technology</strong><p>Zeal College of Engineering and Research, Pune</p><b>CGPA 8.42</b></div></div>
              <div className="education-item"><span className="edu-year">2022</span><div><strong>12th — HSC Science</strong><p>Gandhigram Junior College, Wardha</p><b>88.67%</b></div></div>
              <div className="education-item"><span className="edu-year">2020</span><div><strong>10th — SSC</strong><p>Sunshine High School, Wardha</p><b>90.20%</b></div></div>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading"><span>02 — EXPERIENCE</span><h2>Where I’ve <em>contributed.</em></h2></div>
          <div className="experience panel">
            <div className="timeline-rail"><span /></div>
            <div className="experience-main">
              <div className="experience-top"><div className="role-icon"><ShieldCheck /></div><div><span className="mini-label">GOVERNMENT INTERNSHIP</span><h3>Software Developer Intern (AI)</h3><p>Government of India · PMO</p></div><span className="date-pill">FEB 2026 — AUG 2026</span></div>
              <div className="experience-body">
                <ul>
                  <li>Developed AI-powered cybersecurity workflows integrating LLMs for natural-language task understanding and automated penetration-testing operations.</li>
                  <li>Built backend features using Python and FastAPI to support secure and scalable AI-driven workflow execution.</li>
                  <li>Developed and tested Agentic AI workflows, prompt-engineering strategies and automation pipelines for cybersecurity use cases.</li>
                  <li>Collaborated with cross-functional teams to develop and integrate AI-driven solutions for real-world operational workflows.</li>
                </ul>
              </div>
              <div className="tag-row"><span>Python</span><span>FastAPI</span><span>LLMs</span><span>Agentic AI</span><span>Cybersecurity</span><span>Automation</span></div>
            </div>
            <div className="experience-side"><span className="mini-label">WHAT I WORKED ON</span><div className="side-stat"><strong>01</strong><span>AI-powered security workflows</span></div><div className="side-stat"><strong>02</strong><span>Backend development</span></div><div className="side-stat"><strong>03</strong><span>Agentic automation</span></div></div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading section-heading-row"><div><span>03 — SELECTED WORK</span><h2>Built to solve <em>real problems.</em></h2></div><p>Projects, experiments and proof of work.</p></div>
          <div className="filter-row">
            {["All", "Security", "Code", "AI", "Document"].map(f => <button key={f} className={activeFilter === f ? "filter active" : "filter"} onClick={() => setActiveFilter(f)}>{f}</button>)}
          </div>
          <div className="project-grid">
            {visibleProjects.map(p => <article className={`project-card panel ${p.kind}`} key={p.number}>
              <div className="project-visual"><span className="project-number">{p.number} / WORK</span><div className="visual-orbit">{p.icon}</div><div className="visual-lines"><i /><i /><i /><i /></div><span className="visual-caption">{p.caption}</span></div>
              <div className="project-content"><div className="project-meta"><span>{p.year}</span><span className="project-proof">{p.proof}</span></div><h3>{p.title}</h3><h4>{p.subtitle}</h4><p>{p.description}</p><div className="tag-row">{p.stack.map(s => <span key={s}>{s}</span>)}</div><a className="text-link" href={p.link || SOCIAL.github} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a></div>
            </article>)}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><span>04 — TOOLKIT</span><h2>The tools I <em>work with.</em></h2></div>
          <div className="skills-grid">
            {skillGroups.map((g, i) => <div className={`skill-card panel skill-${i}`} key={g.title}><div className="skill-title"><span>{g.icon}</span><h3>{g.title}</h3></div><div className="skill-list">{g.skills.map(s => <span key={s}>{s}</span>)}</div></div>)}
          </div>
        </section>

        <section className="section" id="achievements">
          <div className="section-heading"><span>05 — RECOGNITION</span><h2>Milestones worth <em>mentioning.</em></h2></div>
          <div className="achievement-grid">
            <div className="achievement panel"><div className="achievement-photo" style={{ backgroundImage: "url('/milestones/parakar.jpeg')" }}><Award /></div><h3>2nd Rank</h3><p>AICTE IDE Bootcamp</p><small>Idea pitching · ParKar · Rajkot</small></div>
            <div className="achievement panel"><div className="achievement-photo" style={{ backgroundImage: "url('/milestones/sih-2025.jpeg')" }}><Trophy /></div><h3>2nd Rank</h3><p>Smart India Hackathon 2025</p><small>National-level final</small></div>
            <div className="achievement panel"><div className="achievement-photo" style={{ backgroundImage: "url('/milestones/leetcode.png')" }}><Code2 /></div><h3>100+ Problems</h3><p>LeetCode</p><small>Data structures & algorithms</small></div>
          </div>
        </section>

        <section className="section" id="certifications">
          <div className="section-heading"><span>06 — CERTIFICATIONS</span><h2>Proof of <em>learning.</em></h2></div>
          <div className="cert-grid">
            {certifications.map(c => (
              <div className="cert-card panel" key={c.title}>
                <div className="cert-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
                <span>{c.note}</span>
                <a className="text-link cert-link" href={c.link} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel panel">
            <div className="contact-copy"><span className="mini-label">07 — CONTACT</span><h2>Have a good problem?<br /><em>Let’s build the solution.</em></h2><p>I’m open to AI engineering, Python/backend and software development opportunities, as well as thoughtful collaborations.</p><div className="contact-details"><a href={`mailto:${EMAIL}`}><Mail size={16} />{EMAIL}</a><a href={`tel:${PHONE}`}><MapPin size={16} />{PHONE}</a><span><MapPin size={16} />Pune, India</span></div><div className="contact-social"><a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href={SOCIAL.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={SOCIAL.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 /></a></div></div>
            <div className="contact-action"><div className="contact-orb"><Mail /></div><span className="mini-label">BEST WAY TO REACH ME</span><h3>Let’s start a conversation.</h3><p>For roles, projects or a quick introduction, email is the easiest way to reach me.</p><button className="button button-lime" onClick={copyEmail}>{copied ? <><CheckCircle2 size={16} /> Email copied</> : <>Copy email <ArrowUpRight size={16} /></>}</button><a className="text-link" href={`mailto:${EMAIL}`}>Or open your email app <ArrowUpRight size={14} /></a></div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home">Nagrale<span>/</span></a><span>Designed & built with intent · © 2026 Aaryan Nagrale</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);