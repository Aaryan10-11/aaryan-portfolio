import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Smooth scrolling (Lenis) ---------- */
export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      anchors: true   // lands sections below the nav via scroll-padding-top
    });
    let id;
    const raf = t => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    window.__lenis = lenis;
    return () => { cancelAnimationFrame(id); lenis.destroy(); delete window.__lenis; };
  }, []);
}

/* ---------- Scroll progress bar, eased toward the real value ---------- */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let cur = 0, id;
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const target = max > 0 ? scrollY / max : 0;
      cur += (target - cur) * 0.14;
      if (ref.current) ref.current.style.transform = `scaleX(${cur.toFixed(4)})`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return <div className="progress" ref={ref} aria-hidden="true" />;
}

/* ---------- Film grain ---------- */
export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}

/* ---------- Glass-lens cursor ---------- */
export function Cursor() {
  const lens = useRef(null);
  const dot = useRef(null);
  useEffect(() => {
    if (!finePointer()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const m = { x: innerWidth / 2, y: innerHeight / 2 };
    const l = { x: m.x, y: m.y };
    let id, shown = false;

    const move = e => {
      m.x = e.clientX; m.y = e.clientY;
      if (!shown) { l.x = m.x; l.y = m.y; shown = true; root.classList.add("cursor-on"); }
      const hot = e.target.closest?.("a, button, [role='button'], input, textarea, select, label");
      root.classList.toggle("cursor-hot", !!hot);
    };
    const leave = () => { shown = false; root.classList.remove("cursor-on"); };
    const down = () => root.classList.add("cursor-down");
    const up = () => root.classList.remove("cursor-down");

    const tick = () => {
      const k = reduced() ? 1 : 0.2;
      l.x += (m.x - l.x) * k;
      l.y += (m.y - l.y) * k;
      if (lens.current) lens.current.style.transform = `translate3d(${l.x}px, ${l.y}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    addEventListener("blur", leave);
    addEventListener("mousedown", down);
    addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      removeEventListener("blur", leave);
      removeEventListener("mousedown", down);
      removeEventListener("mouseup", up);
      root.classList.remove("has-cursor", "cursor-on", "cursor-hot", "cursor-down");
    };
  }, []);
  return (
    <>
      <div className="cursor-lens" ref={lens} aria-hidden="true"><span /></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}

/* ---------- Card spotlight: a soft glow that follows the pointer inside cards ---------- */
export function useCardSpotlight() {
  useEffect(() => {
    if (!finePointer()) return;
    const move = e => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("mousemove", move, { passive: true });
    return () => removeEventListener("mousemove", move);
  }, []);
}

/* ---------- Word-by-word heading reveal ---------- */
export function Words({ text, as: Tag = "h2", className = "" }) {
  const words = text.split(" ");
  return (
    <Tag className={`words ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ "--i": i }}>{w}</span>
          </span>{i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/* ---------- Pixel bot buddies ----------
   A few tiny pixel robots float slowly around the page. They bob, blink, and
   their antenna light pulses. Their eyes follow the cursor, and when it comes
   close they send up a little pixel heart. Faint pixel sparkles twinkle around. */
const BOT = [
  "......A......",
  "......S......",
  "...BBBBBBB...",
  "..BBBBBBBBB..",
  "..BFFFFFFFB..",
  "BBBFFFFFFFBBB",
  "BBBFFFFFFFBBB",
  "..BCFFFFFCB..",
  "..BFFFFFFFB..",
  "..BBBBBBBBB..",
  "...BBBBBBB...",
  "....J...J...."
];
const BOT_W = BOT[0].length, BOT_H = BOT.length;
const HEART = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];
const BOT_COLORS = [
  { body: "#ece7db", eye: "#e98259" },
  { body: "#ece7db", eye: "#60c4ba" },
  { body: "#f2c9b4", eye: "#e98259" }
];

export function PixelBots() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, px = 4, bots = [], sparkles = [], hearts = [], id, t = 0;
    const mouse = { x: -9999, y: -9999 };

    const makeBot = i => ({
      x: Math.random() * w, y: 90 + Math.random() * (h - 200),
      vx: (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * 0.14),
      vy: (Math.random() - 0.5) * 0.1,
      phase: Math.random() * 100,
      blinkAt: 60 + Math.floor(Math.random() * 240),
      cool: 0,
      color: BOT_COLORS[i % BOT_COLORS.length]
    });
    const makeSparkle = () => ({ x: Math.random() * w, y: Math.random() * h, phase: Math.random() * 200, speed: 0.012 + Math.random() * 0.015 });

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      px = w < 700 ? 3 : 4;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 700 ? 2 : 3;
      while (bots.length < n) bots.push(makeBot(bots.length));
      bots.length = n;
      const s = w < 700 ? 8 : 14;
      while (sparkles.length < s) sparkles.push(makeSparkle());
      sparkles.length = s;
    };

    const rect = (x, y, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), px, px); };

    const step = b => {
      b.x += b.vx; b.y += b.vy;
      // drift slowly and turn back softly at the edges
      const bw = BOT_W * px, bh = BOT_H * px;
      if (b.x < 10 || b.x > w - bw - 10) b.vx *= -1;
      if (b.y < 80 || b.y > h - bh - 30) b.vy *= -1;
      b.x = Math.min(Math.max(b.x, 10), w - bw - 10);
      b.y = Math.min(Math.max(b.y, 80), h - bh - 30);
      if (Math.random() < 0.004) b.vy = (Math.random() - 0.5) * 0.1;
      if (--b.blinkAt < -8) b.blinkAt = 120 + Math.floor(Math.random() * 300);
      // a heart when the cursor comes close
      if (b.cool > 0) b.cool--;
      const cx = b.x + bw / 2, cy = b.y + bh / 2;
      if (b.cool === 0 && Math.hypot(cx - mouse.x, cy - mouse.y) < 130) {
        hearts.push({ x: cx - 3.5 * (px - 1), y: b.y - 6, life: 0 });
        b.cool = 150;
      }
    };

    const drawBot = b => {
      const bob = Math.round(Math.sin(t * 0.03 + b.phase) * 1.5) * px / 2;
      const ox = b.x, oy = b.y + bob;
      const bw = BOT_W * px, bh = BOT_H * px;
      // eyes look toward the cursor
      const dx = mouse.x - (ox + bw / 2), dy = mouse.y - (oy + bh / 2);
      const far = mouse.x < -1000;
      const lx = far ? 0 : Math.abs(dx) < 40 ? 0 : Math.sign(dx);
      const ly = far ? 0 : dy < -60 ? -1 : 0;
      const blinking = b.blinkAt < 0;
      for (let r = 0; r < BOT_H; r++) {
        for (let k = 0; k < BOT_W; k++) {
          const ch = BOT[r][k];
          if (ch === ".") continue;
          let c;
          if (ch === "B") c = b.color.body;
          else if (ch === "F") c = "#1c1716";
          else if (ch === "C") c = "rgba(240,128,140,0.85)";
          else if (ch === "S") c = "#9a958d";
          else if (ch === "A") { const p = (Math.sin(t * 0.06 + b.phase) + 1) / 2; c = `rgba(233,130,89,${(0.45 + p * 0.55).toFixed(2)})`; }
          else if (ch === "J") { if ((t >> 3) % 2) continue; c = "rgba(96,196,186,0.6)"; }
          rect(ox + k * px, oy + r * px, c);
        }
      }
      // eyes: two pixels tall, or a flat line while blinking
      [4, 8].forEach(col => {
        const ex = ox + (col + lx) * px;
        if (blinking) rect(ex, oy + 6 * px, b.color.eye);
        else { rect(ex, oy + (5 + ly) * px, b.color.eye); rect(ex, oy + (6 + ly) * px, b.color.eye); }
      });
      // smile
      rect(ox + 4 * px, oy + 7 * px, "#f2efe6");
      rect(ox + 8 * px, oy + 7 * px, "#f2efe6");
      for (let k = 5; k <= 7; k++) rect(ox + k * px, oy + 8 * px, "#f2efe6");
    };

    const drawSparkle = s => {
      const p = Math.max(0, Math.sin(t * s.speed + s.phase));
      if (p < 0.05) return;
      const a = (p * 0.5).toFixed(3);
      const q = px - 1;
      ctx.fillStyle = `rgba(242,239,230,${a})`;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), q, q);
      if (p > 0.6) {
        ctx.fillStyle = `rgba(242,239,230,${(p * 0.25).toFixed(3)})`;
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([i, j]) => ctx.fillRect(Math.round(s.x + i * q), Math.round(s.y + j * q), q, q));
      }
    };

    const drawHeart = hrt => {
      const a = Math.max(0, 1 - hrt.life / 90);
      const q = px - 1;
      ctx.fillStyle = `rgba(233,130,89,${(a * 0.95).toFixed(3)})`;
      HEART.forEach((row, r) => [...row].forEach((ch, k) => {
        if (ch === "X") ctx.fillRect(Math.round(hrt.x + k * q), Math.round(hrt.y - hrt.life * 0.5 + r * q), q, q);
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      sparkles.forEach(drawSparkle);
      bots.forEach(drawBot);
      hearts.forEach(drawHeart);
    };
    const loop = () => {
      t++;
      bots.forEach(step);
      hearts.forEach(hrt => hrt.life++);
      hearts = hearts.filter(hrt => hrt.life < 90);
      frame();
      id = requestAnimationFrame(loop);
    };
    const onMove = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    resize();
    addEventListener("resize", resize);
    addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    if (reduced()) { t = 40; frame(); }     // one still frame instead of motion
    else id = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
      removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return <canvas className="streams" ref={ref} aria-hidden="true" />;
}
