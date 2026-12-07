import React, { useEffect, useState } from "react";

/* A tiny client-side router: real URLs like /projects/codepilot-ai, history
   back and forward, and scroll restoration when you come back to the list. */

const listeners = new Set();
if (typeof history !== "undefined") history.scrollRestoration = "manual";

export function navigate(to) {
  const url = new URL(to, location.origin);
  if (url.pathname === location.pathname && url.hash === location.hash && !url.hash) return;
  // remember where we were, so Back returns to the same spot
  history.replaceState({ ...(history.state || {}), scroll: scrollY }, "");
  history.pushState({}, "", url.pathname + url.hash);
  listeners.forEach(fn => fn({ hash: url.hash, restore: null }));
}

export function useRoute() {
  const [route, setRoute] = useState({ path: location.pathname, hash: location.hash, restore: null, key: 0 });
  useEffect(() => {
    const update = info => setRoute(r => ({ path: location.pathname, hash: info.hash, restore: info.restore, key: r.key + 1 }));
    listeners.add(update);
    const onPop = () => update({ hash: location.hash, restore: history.state?.scroll ?? null });
    addEventListener("popstate", onPop);
    return () => { listeners.delete(update); removeEventListener("popstate", onPop); };
  }, []);
  return route;
}

/* Scroll to the right place after every route change. */
export function useRouteScroll(route) {
  useEffect(() => {
    if (route.key === 0) return;
    const lenis = window.__lenis;
    const go = (target, offset = 0) =>
      lenis ? lenis.scrollTo(target, { immediate: true, force: true, offset }) : window.scrollTo(0, typeof target === "number" ? target : target.getBoundingClientRect().top + scrollY + offset);
    requestAnimationFrame(() => {
      // the page just changed height; let Lenis re-measure before scrolling
      lenis?.resize();
      if (route.restore != null) return go(route.restore);
      const el = route.hash && document.getElementById(decodeURIComponent(route.hash.slice(1)));
      // Lenis already honours the page's scroll-padding-top, so no extra offset
      if (el) return go(el, lenis ? 0 : -96);
      go(0);
    });
  }, [route.key]);
}

export function Link({ to, onClick, ...rest }) {
  const handle = e => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest} />;
}
