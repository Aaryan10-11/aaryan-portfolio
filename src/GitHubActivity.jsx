import React, { useEffect, useMemo, useRef, useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";

/* Live GitHub contribution map. Data comes from a public, CORS-enabled API
   that reads the contribution calendar on the GitHub profile, so it updates
   on its own; nothing is stored in the repo. */

const API = user => `https://github-contributions-api.jogruber.de/v4/${user}?y=last`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const day = s => new Date(s + "T00:00:00Z");
const fmt = s => {
  const d = day(s);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

function summarise(days) {
  // weeks as columns, Sunday on top, like the calendar on GitHub
  const weeks = [];
  let week = new Array(day(days[0].date).getUTCDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length) weeks.push(week);

  const months = [];
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    const m = first && day(first.date).getUTCMonth();
    if (first && (i === 0 || m !== months[months.length - 1]?.m)) months.push({ m, i });
  });
  if (months.length > 1 && months[1].i - months[0].i < 3) months.shift(); // avoid overlapping labels

  let streak = 0, best = 0, run = 0;
  for (const d of days) { run = d.count ? run + 1 : 0; best = Math.max(best, run); }
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count) streak++;
    else if (i === days.length - 1) continue; // today may still be empty
    else break;
  }
  const active = days.filter(d => d.count).length;
  const top = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
  return { weeks, months, streak, best, active, top };
}

export default function GitHubActivity({ user, profile }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState(null);
  const [shown, setShown] = useState(false);
  const box = useRef(null);
  const scroller = useRef(null);

  useEffect(() => {
    let alive = true;
    fetch(API(user))
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(j => { if (alive) setData({ total: j.total?.lastYear ?? 0, days: j.contributions }); })
      .catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [user]);

  // fill the grid in once it scrolls into view
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s = useMemo(() => (data?.days?.length ? summarise(data.days) : null), [data]);

  // on narrow screens start at the most recent weeks
  useEffect(() => {
    if (s && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [s]);

  return (
    <div className={`card gh${shown ? " in" : ""}`} ref={box}>
      <div className="gh-head">
        <div>
          <p className="gh-kicker"><span className="gh-live" /> live from GitHub</p>
          <h3 className="gh-title">
            {s ? <><strong>{data.total}</strong> contributions in the last year</> : failed ? "GitHub activity" : "Loading contributions…"}
          </h3>
        </div>
        <a className="pill gh-link" href={profile} target="_blank" rel="noreferrer">
          <Github size={15} /> @{user} <ArrowUpRight size={14} />
        </a>
      </div>

      {failed && (
        <p className="gh-empty">The contribution map could not be loaded right now. You can see it on my GitHub profile.</p>
      )}

      {!failed && (
        <div className="gh-scroll" ref={scroller}>
          <div className="gh-cal" style={{ "--weeks": s ? s.weeks.length : 53 }}>
            <div className="gh-months" aria-hidden="true">
              {s?.months.map(({ m, i }) => (
                <span key={`${m}-${i}`} style={{ gridColumn: i + 1 }}>{MONTHS[m]}</span>
              ))}
            </div>
            <div className="gh-days" aria-hidden="true"><span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /></div>
            <div className="gh-grid" role="img" aria-label={s ? `${data.total} GitHub contributions in the last year` : "Loading GitHub contributions"}>
              {(s ? s.weeks : Array.from({ length: 53 }, () => new Array(7).fill(undefined))).map((w, wi) => (
                <div className="gh-week" key={wi}>
                  {w.map((d, di) =>
                    d === null ? <i key={di} className="gh-cell gh-pad" /> : (
                      <i
                        key={di}
                        className={`gh-cell${d ? ` l${d.level}` : " gh-skel"}`}
                        style={{ "--d": `${wi * 14 + di * 6}ms` }}
                        onMouseEnter={d ? () => setHover(d) : undefined}
                        onMouseLeave={d ? () => setHover(null) : undefined}
                        title={d ? `${d.count} contribution${d.count === 1 ? "" : "s"} on ${fmt(d.date)}` : undefined}
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {s && (
        <div className="gh-foot">
          <p className="gh-hover" aria-live="polite">
            {hover
              ? <><strong>{hover.count}</strong> contribution{hover.count === 1 ? "" : "s"} on {fmt(hover.date)}</>
              : <>Most active: <strong>{s.top.count}</strong> on {fmt(s.top.date)}</>}
          </p>
          <ul className="gh-stats">
            <li><strong>{s.active}</strong> active days</li>
            <li><strong>{s.streak}</strong> day{s.streak === 1 ? "" : "s"} current streak</li>
            <li><strong>{s.best}</strong>-day best streak</li>
          </ul>
          <div className="gh-legend" aria-hidden="true">
            Less <i className="gh-cell l0" /><i className="gh-cell l1" /><i className="gh-cell l2" /><i className="gh-cell l3" /><i className="gh-cell l4" /> More
          </div>
        </div>
      )}
    </div>
  );
}
