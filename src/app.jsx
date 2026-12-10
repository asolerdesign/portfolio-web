/* App shell + screen routing + Tweaks panel. */

import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { TopNav, Footer } from "./components.jsx";
import {
  WORKS, HomeScreen, WorkScreen, CaseStudy, AboutScreen, ContactScreen,
  LegalScreen, PrivacyScreen,
} from "./screens.jsx";
import {
  useTweaks, TweaksPanel, TweakSection,
  TweakSlider, TweakToggle, TweakRadio,
} from "./tweaks-panel.jsx";
import { LangProvider } from "./i18n.jsx";

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "pagePad": 24,
  "gridCols": 12,
  "gridGap": 24,
  "showGrid": false,
  "heroAspect": "16 / 7",
  "navLinkSize": 26,
  "wordmarkSize": 16
}/*EDITMODE-END*/;

function GridOverlay({ cols }) {
  return (
    <div className="grid-overlay" aria-hidden="true">
      <div className="grid-overlay-inner">
        {Array.from({ length: cols }).map((_, i) => <span key={i} />)}
      </div>
    </div>
  );
}

/* ---------------- URLs ------------------------------------------------
   Every page has its own address, pushed onto the browser history, so the
   back/forward buttons move between pages and any page can be reloaded or
   linked to: / · /work · /work/<project> · /about · /contact · /legal ·
   /privacy. Anything else falls back to the home page. (Cloudflare Pages
   serves index.html for every path — see public/_redirects.) */
const PATHS = {
  home: "/", work: "/work", about: "/about", contact: "/contact",
  legal: "/legal", privacy: "/privacy",
};

function routeFromPath(pathname) {
  const p = (pathname || "/").replace(/\/+$/, "") || "/";
  const m = p.match(/^\/work\/([\w-]+)$/);
  if (m && WORKS.some((w) => w.id === m[1])) return { screen: "case", caseId: m[1] };
  const screen = Object.keys(PATHS).find((k) => PATHS[k] === p);
  return { screen: screen || "home", caseId: null };
}

const pathFor = (screen, caseId) =>
  screen === "case" ? `/work/${caseId}` : PATHS[screen] || "/";

const INITIAL_ROUTE = routeFromPath(window.location.pathname);

function App() {
  const [screen, setScreen] = useState(INITIAL_ROUTE.screen);
  const [caseId, setCaseId] = useState(INITIAL_ROUTE.caseId);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Scroll position to restore once the next page has rendered (browser
  // back/forward); null means "top of the page".
  const pendingScroll = React.useRef(null);

  // Moves to a page and records it in the browser history. The page being
  // left remembers its scroll position, so coming back lands where you were.
  const navigate = (s, id) => {
    const { pathname, search, hash } = window.location;
    window.history.replaceState({ ...(window.history.state || {}), scroll: window.scrollY }, "", pathname + search + hash);
    window.history.pushState({ scroll: 0 }, "", pathFor(s, id));
    if (s === "case") setCaseId(id);
    setScreen(s);
  };

  const openCase = (id) => navigate("case", id);

  // Minimal curtain wipe between pages. It is only ever mounted while a
  // transition runs, so it can never be left stuck over the page, and it
  // steps aside entirely for prefers-reduced-motion.
  const [curtain, setCurtain] = useState(null); // null | "in" | "out"
  const timers = React.useRef([]);
  const run = React.useRef(0); // remounts the curtain so a re-entered wipe restarts
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clearTimers, []);

  const withCurtain = (go) => {
    const reduced = typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { go(); return; }
    clearTimers();
    run.current += 1;
    setCurtain("in");
    timers.current.push(setTimeout(() => {
      go();
      setCurtain("out");
      timers.current.push(setTimeout(() => setCurtain(null), 420));
    }, 340));
  };

  // Every page change wears the curtain — nav links, breadcrumbs, the footer,
  // the home CTA, a project card. The single exception is the prev/next pair
  // inside a case study, which gets the raw openCase as `stepCase`. Navigating
  // to the page you are already on is a no-op rather than a wipe over nothing.
  const goScreen = (s) => { if (s !== screen) withCurtain(() => navigate(s)); };
  const goCase = (id) => {
    if (screen === "case" && id === caseId) return;
    withCurtain(() => openCase(id));
  };

  // Normalise the address on first load (unknown paths → "/") and take over
  // scroll restoration, since the browser can't know when a page is drawn.
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const path = pathFor(INITIAL_ROUTE.screen, INITIAL_ROUTE.caseId);
    if (window.location.pathname !== path) window.history.replaceState(window.history.state, "", path);
  }, []);

  // Browser back/forward: show the page in the address bar (behind the same
  // curtain as any other page change) and put the scroll back where it was.
  const withCurtainRef = React.useRef(withCurtain);
  withCurtainRef.current = withCurtain;
  useEffect(() => {
    const onPop = (e) => {
      const y = e.state && typeof e.state.scroll === "number" ? e.state.scroll : 0;
      withCurtainRef.current(() => {
        const r = routeFromPath(window.location.pathname);
        pendingScroll.current = y;
        if (r.caseId) setCaseId(r.caseId);
        setScreen(r.screen);
      });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const y = pendingScroll.current;
    pendingScroll.current = null;
    window.scrollTo({ top: y || 0, behavior: "instant" });
  }, [screen, caseId]);

  // Apply tweaks to root CSS vars + body class
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--page-pad",      t.pagePad + "px");
    r.style.setProperty("--grid-cols",     String(t.gridCols));
    r.style.setProperty("--grid-gap",      t.gridGap + "px");
    r.style.setProperty("--hero-aspect",   t.heroAspect);
    r.style.setProperty("--nav-link-size", t.navLinkSize + "px");
    r.style.setProperty("--wordmark-size", t.wordmarkSize + "px");
    document.body.classList.toggle("show-grid", !!t.showGrid);
  }, [t]);

  let body;
  switch (screen) {
    case "work":    body = <WorkScreen openCase={goCase} setScreen={goScreen} />; break;
    case "case":    body = <CaseStudy caseId={caseId} setScreen={goScreen} stepCase={openCase} />; break;
    case "about":   body = <AboutScreen setScreen={goScreen} />; break;
    case "contact": body = <ContactScreen setScreen={goScreen} />; break;
    case "legal":   body = <LegalScreen />; break;
    case "privacy": body = <PrivacyScreen />; break;
    case "home":
    default:        body = <HomeScreen setScreen={goScreen} openCase={goCase} />;
  }

  return (
    <LangProvider>
      <TopNav screen={screen === "case" ? "work" : screen} setScreen={goScreen} />
      <div data-screen-label={screen[0].toUpperCase() + screen.slice(1)}>
        {body}
      </div>
      <Footer setScreen={goScreen} />

      {curtain ? <div key={run.current} className={`curtain curtain-${curtain}`} aria-hidden="true" /> : null}

      <GridOverlay cols={t.gridCols} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Grid &amp; margins">
          <TweakSlider
            label="Side margin (L/R)"
            value={t.pagePad} min={16} max={96} step={2} unit="px"
            onChange={(v) => setTweak("pagePad", v)}
          />
          <TweakRadio
            label="Columns"
            value={t.gridCols}
            options={[{ value: 8, label: "8" }, { value: 12, label: "12" }, { value: 16, label: "16" }]}
            onChange={(v) => setTweak("gridCols", v)}
          />
          <TweakSlider
            label="Gutter"
            value={t.gridGap} min={8} max={48} step={2} unit="px"
            onChange={(v) => setTweak("gridGap", v)}
          />
          <TweakToggle
            label="Show grid overlay"
            value={t.showGrid}
            onChange={(v) => setTweak("showGrid", v)}
          />
        </TweakSection>

        <TweakSection label="Hero photo">
          <TweakRadio
            label="Aspect"
            value={t.heroAspect}
            options={[
              { value: "16 / 7", label: "16:7" },
              { value: "16 / 9", label: "16:9" },
              { value: "3 / 2",  label: "3:2" },
              { value: "4 / 3",  label: "4:3" },
            ]}
            onChange={(v) => setTweak("heroAspect", v)}
          />
        </TweakSection>

        <TweakSection label="Navigation">
          <TweakSlider
            label="Wordmark size"
            value={t.wordmarkSize} min={12} max={24} step={1} unit="px"
            onChange={(v) => setTweak("wordmarkSize", v)}
          />
          <TweakSlider
            label="Nav link size"
            value={t.navLinkSize} min={16} max={40} step={1} unit="px"
            onChange={(v) => setTweak("navLinkSize", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </LangProvider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
