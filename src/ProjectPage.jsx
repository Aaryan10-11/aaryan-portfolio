import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Github, Play, Lock, MessageSquare, ShieldCheck, Search,
  BrainCircuit, Layers, Zap, Activity, BarChart3, FolderTree, Code2, Puzzle, Upload, PenLine,
  Eye, Lightbulb, FileText, Split, Database, CheckCircle2, Circle, CircleDot
} from "lucide-react";
import { Words } from "./effects";
import { SkillIcon } from "./skillIcons";
import { Link } from "./router";
import { projects } from "./projects";

const ICONS = {
  message: MessageSquare, shield: ShieldCheck, search: Search, brain: BrainCircuit, layers: Layers,
  zap: Zap, activity: Activity, chart: BarChart3, folder: FolderTree, code: Code2, puzzle: Puzzle,
  upload: Upload, pen: PenLine, eye: Eye, lightbulb: Lightbulb, file: FileText, split: Split,
  database: Database, check: CheckCircle2, lock: Lock, github: Github, play: Play
};

const pad = n => String(n).padStart(2, "0");

function Label({ n, children }) {
  return <p className="label"><span>{n} /</span> {children}<i /></p>;
}

/* ---------- Animated architecture diagram ----------
   Nodes on a grid, curved links between them, data packets flowing along the
   links, and a step explorer that walks through the nodes one by one. */
const NODE_W = 172, NODE_H = 70, GAP_X = 46, GAP_Y = 52, PAD = 24;
const KIND_TAG = { input: "input", service: "service", agent: "agent", store: "store", human: "human", output: "output" };

function Diagram({ slug, spec }) {
  const { nodes, edges } = spec;
  const wrap = useRef(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cols = Math.max(...nodes.map(n => n.col)) + 1;
  const W = PAD * 2 + cols * NODE_W + (cols - 1) * GAP_X;
  const H = PAD * 2 + 3 * NODE_H + 2 * GAP_Y;
  const pos = useMemo(() => Object.fromEntries(nodes.map(n => [n.id, {
    x: PAD + n.col * (NODE_W + GAP_X), y: PAD + n.row * (NODE_H + GAP_Y)
  }])), [nodes]);

  const paths = useMemo(() => edges.map(([a, b]) => {
    const A = pos[a], B = pos[b];
    const sameCol = A.x === B.x;
    if (sameCol) {
      const down = B.y > A.y;
      const x = A.x + NODE_W / 2;
      const y1 = down ? A.y + NODE_H : A.y, y2 = down ? B.y : B.y + NODE_H;
      return `M ${x} ${y1} L ${x} ${y2}`;
    }
    const right = B.x > A.x;
    const x1 = right ? A.x + NODE_W : A.x, x2 = right ? B.x : B.x + NODE_W;
    const y1 = A.y + NODE_H / 2, y2 = B.y + NODE_H / 2;
    const mid = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
  }), [edges, pos]);

  // start once the diagram scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // walk through the steps until the visitor takes over
  useEffect(() => {
    if (!inView || paused || reduced) return;
    const t = setInterval(() => setActive(a => (a + 1) % nodes.length), 3200);
    return () => clearInterval(t);
  }, [inView, paused, nodes.length, reduced]);

  const activeId = nodes[active].id;
  const pick = i => { setActive(i); setPaused(true); };
  const node = nodes[active];

  return (
    <div className={`diagram${inView ? " in" : ""}`} ref={wrap}>
      <div className="diagram-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 760) }} role="img" aria-label={`${spec.title}: ${nodes.map(n => n.label).join(", ")}`}>
          <defs>
            <pattern id={`${slug}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(242,239,230,.07)" />
            </pattern>
            <marker id={`${slug}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </marker>
          </defs>
          <rect width={W} height={H} fill={`url(#${slug}-grid)`} />

          {paths.map((d, i) => {
            const [a, b] = edges[i];
            const hot = a === activeId || b === activeId;
            return (
              <g key={i} className={`edge${hot ? " hot" : ""}`} style={{ "--i": i }}>
                <path id={`${slug}-e${i}`} className="edge-base" d={d} pathLength="1" />
                {/* arrowhead appears once the link has drawn in */}
                <path className="edge-head" d={d} fill="none" stroke="none" markerEnd={`url(#${slug}-arrow)`} />
                <path className="edge-flow" d={d} />
                {inView && !reduced && (
                  <g className="packet">
                    <circle r="8" className="packet-glow" />
                    <circle r="3.2" className="packet-core" />
                    <animateMotion dur={`${2.2 + (i % 3) * 0.4}s`} begin={`${(i * 0.37) % 2.2}s`} repeatCount="indefinite" rotate="auto">
                      <mpath href={`#${slug}-e${i}`} />
                    </animateMotion>
                  </g>
                )}
              </g>
            );
          })}

          {nodes.map((n, i) => {
            const p = pos[n.id];
            return (
              <g
                key={n.id}
                className={`node node-${n.kind}${n.id === activeId ? " active" : ""}`}
                style={{ "--i": i }}
                transform={`translate(${p.x} ${p.y})`}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}: ${n.desc}`}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                onMouseLeave={() => setPaused(false)}
                onBlur={() => setPaused(false)}
              >
                <g className="node-inner">
                  <rect className="node-ring" x="-5" y="-5" width={NODE_W + 10} height={NODE_H + 10} rx="18" />
                  <rect className="node-box" width={NODE_W} height={NODE_H} rx="14" />
                  <circle className="node-dot" cx="16" cy="18" r="3.5" />
                  <text className="node-tag" x="26" y="21.5">{KIND_TAG[n.kind]}</text>
                  <text className="node-label" x="14" y="44">{n.label}</text>
                  <text className="node-sub" x="14" y="60">{n.sub}</text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="diagram-caption card" aria-live="polite">
        <div className="caption-step">
          <span className="caption-num">{pad(active + 1)}<small>/{pad(nodes.length)}</small></span>
          <span className={`caption-kind kind-${node.kind}`}>{KIND_TAG[node.kind]}</span>
        </div>
        <div className="caption-body">
          <h4>{node.label}</h4>
          <p>{node.desc}</p>
        </div>
        <div className="caption-dots" role="tablist" aria-label="Diagram steps">
          {nodes.map((n, i) => (
            <button
              key={n.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={n.label}
              className={i === active ? "on" : ""}
              onClick={() => pick(i)}
            />
          ))}
        </div>
      </div>
      <p className="diagram-hint">Hover or tap a block to explore each step.</p>
    </div>
  );
}

/* ---------- The project page ---------- */
export default function ProjectPage({ project }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    const prev = document.title;
    document.title = `${project.title} — Aaryan Nagrale`;
    return () => { document.title = prev; };
  }, [project]);

  return (
    <main className="pp" key={project.slug}>
      <section className="pp-hero wrap reveal">
        <Link to="/#projects" className="pp-back"><ArrowLeft size={15} /> All projects</Link>
        <p className="pp-kicker"><span>project / {pad(index + 1)}</span> {project.kind}</p>
        <Words as="h1" text={project.title} className="pp-title" />
        <p className="pp-tagline">{project.tagline}</p>
        <div className="pp-actions">
          {project.links.map(l => {
            const Icon = ICONS[l.icon] || ArrowUpRight;
            return (
              <a key={l.href} className="pill pill-accent" href={l.href} target="_blank" rel="noreferrer">
                <Icon size={15} /> {l.label} <ArrowUpRight size={14} />
              </a>
            );
          })}
          {project.note && <p className="pp-note"><Lock size={13} /> {project.note}</p>}
        </div>
        <ul className="chips pp-stack">{project.stack.map(s => <li key={s}><SkillIcon name={s} />{s}</li>)}</ul>
      </section>

      <section className="wrap reveal">
        <ul className="pp-stats stagger">
          {project.stats.map(s => (
            <li key={s.label} className="card pp-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {(project.video || project.image) && (
        <section className="wrap reveal">
          <div className="pp-media card">
            <div className="pp-media-bar"><i /><i /><i /><span>{project.video ? "demo.mp4" : "screenshot"}</span></div>
            {project.video ? (
              <div className="pp-video">
                <iframe src={project.video} title={`Demo video of ${project.title}`} loading="lazy" allow="autoplay; fullscreen" allowFullScreen />
              </div>
            ) : (
              <img src={project.image.src} alt={project.image.alt} loading="lazy" />
            )}
          </div>
        </section>
      )}

      <section className="section pp-section">
        <div className="wrap reveal">
          <Label n="01">how.it.works</Label>
          <Words text={project.diagram.title} />
          <Diagram slug={project.slug} spec={project.diagram} />
        </div>
      </section>

      <section className="section pp-section">
        <div className="wrap reveal pp-story">
          <div className="card pp-story-card">
            <p className="label-mono">the problem</p>
            <p>{project.problem}</p>
          </div>
          <div className="card pp-story-card pp-story-accent">
            <p className="label-mono">what I built</p>
            <p>{project.solution}</p>
          </div>
        </div>
      </section>

      <section className="section pp-section">
        <div className="wrap reveal">
          <Label n="02">features</Label>
          <Words text="What it does" />
          <div className="pp-features stagger">
            {project.features.map(f => {
              const Icon = ICONS[f.icon] || CircleDot;
              return (
                <div className="card pp-feature" key={f.title}>
                  <span className="pp-feature-icon"><Icon size={18} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pp-section">
        <div className="wrap split reveal">
          <div className="split-head">
            <Label n="03">decisions</Label>
            <Words text="Engineering choices" />
            <p className="cap">The calls that shaped how it works.</p>
          </div>
          <ol className="pp-decisions stagger">
            {project.decisions.map((d, i) => (
              <li className="card" key={d.title}>
                <span className="pp-dec-num">{pad(i + 1)}</span>
                <div><h3>{d.title}</h3><p>{d.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {project.roadmap && (
        <section className="section pp-section">
          <div className="wrap reveal">
            <Label n="04">roadmap</Label>
            <Words text="Where it's going" />
            <ol className="pp-roadmap stagger">
              {project.roadmap.map(m => (
                <li key={m.id} className={m.done ? "done" : ""}>
                  <span className="pp-rm-dot">{m.done ? <CheckCircle2 size={16} /> : <Circle size={16} />}</span>
                  <span className="pp-rm-id">{m.id}</span>
                  <span className="pp-rm-text">{m.text}</span>
                  <span className="pp-rm-state">{m.done ? "Done" : "Planned"}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section pp-section">
        <div className="wrap reveal">
          <Link to={`/projects/${next.slug}`} className="card pp-next">
            <span className="label-mono">next project</span>
            <span className="pp-next-title">{next.title}</span>
            <span className="pp-next-arrow"><ArrowRight size={20} /></span>
          </Link>
          <div className="pp-bottom">
            <Link to="/#projects" className="pill"><ArrowLeft size={15} /> Back to all projects</Link>
            <Link to="/#contact" className="pill">Talk to me about this project <ArrowUpRight size={15} className="accent" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
