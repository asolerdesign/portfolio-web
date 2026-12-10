/* Screens for the Alberto Soler portfolio. */

import React from "react";
import { I, Breadcrumbs, ContactForm } from "./components.jsx";
import { useLang } from "./i18n.jsx";

const WORKS = [
{ id: "onami", name: "ONAMI", year: 2026, layout: "C",
  product: "Creative Direction, Visual Identity, Packaging",
  collaborators: [["Creative Director & Designer", "Alberto Soler"]],
  desc: "ONAMI is a brand specialising in products for cats. The brief was to create the brand from scratch: starting with the naming, moving on to the visual identity and finishing with the packaging of its first product, tofu cat litter. The brief set three conditions: the brand had to be able to grow beyond litter into other pet products, have a premium yet accessible positioning, and convey tranquillity and calm through a minimalist code.\n\nThe concept was born from the association of several ideas. Before moving on to the naming, five brand values were defined, and their initials later gave rise to the name ONAMI. From this association with the number 5 comes a rule that applies across the whole brand universe, with 5 as its axis: grids based on multiples of 5, proportions derived from the number, a maximum of five formats or flavours per product, and a symbol created by multiplying the base shape of the mark by five.\n\nThe result of this conceptual anchoring and storytelling is a restrained, luminous and airy identity that feels carefully crafted without drifting away from everyday use and that, through its delicacy and tone of voice, conveys a sense of calm, cleanliness, love and closeness." },
{ id: "can-soler", name: "Can Soler", year: 2025, layout: "B",
  image: "/assets/work/can-soler-card.jpg",
  galleryCount: 8,
  product: "Visual Identity, Packaging, Web, Social Media",
  collaborators: [["Creative Director", "Jordi Santamaria"], ["Designer", "Alberto Soler"], ["Photography & Social Media", "Niumud"], ["Interior Design", "David Pablo García"]],
  desc: "Can Soler has been making ice cream and selling nougat for more than 50 years. The brief was a complete brand refresh, aimed at reaching a younger audience while keeping the essence of its origins, tradition and values. The result is a versatile, timeless brand able to speak to the company's many target audiences." },
{ id: "iaia", name: "IAIA Cheesecake", year: 2025, layout: "B",
  product: "Visual Identity, Packaging",
  collaborators: [["Creative Director", "Jordi Santamaria"], ["Designer", "Alberto Soler"], ["Photography", "Elisabet Encina"]],
  desc: "IAIA Cheesecake was born during the pandemic, baking cheesecakes under the name “Iaia Artesana”. The brief was a change of direction and focus for the brand, with a twofold aim: on the one hand, to leave behind the stigma and the nostalgic feel carried by the word “iaia” (grandma); on the other, to build a very specific business model, selling cheesecakes both B2B and B2C. The result is a brand whose visual concept is built on extreme simplicity, purity and timelessness, strongly influenced by Japanese minimalism." },
{ id: "saint-louis", name: "Saint Louis", year: 2024,
  galleryCount: 6,
  product: "Creative Direction, Visual Identity",
  collaborators: [["Creative Director & Designer", "Alberto Soler"]],
  desc: "Saint Louis is my final degree project, developed at university. The project explores heraldic research through a contemporary, minimalist approach, reinterpreting traditional symbolism within a modern visual language.\n\nThe concept behind the project is based on a simple question: if a medieval monarch were alive today, what would his image, visual communication and personal brand look like?\n\nThe identity is inspired by Louis IX of France, also known as Saint Louis, a monarch remembered for his humility, devotion and strong bond with the Catholic faith.\n\nThe result is a visual identity system conceptually rooted in quiet luxury and divided into three distinct marks, each designed for a specific purpose: the logo symbol is used for corporate applications, the heraldic shield represents the symbolic dimension of the brand, and the signature is reserved for authorship and more personal applications." },
{ id: "creative4funnel", name: "Andorra Creator Studio", year: 2023,
  galleryCount: 2,
  product: "Creative Direction, Visual Identity",
  collaborators: [["Creative Director & Designer", "Alberto Soler"]],
  desc: "The challenge for Andorra Creator Studio was to turn Marc Ramos's project — focused on building sales funnels and producing tailor-made events for infoproduct entrepreneurs and online creators — into a real, easily recognisable brand. From the outset, the visual identity and its construction ground the visual concept in a modern, technological environment. The result is a striking, versatile image, thanks to the adaptability of the brand symbol and the character of its colour palette, recognisable as both CREATIVE4FUNNEL and Andorra Creator Studio." },
{ id: "cheff", name: "Cheff", year: 2021,
  galleryCount: 3,
  product: "Creative Direction, Visual Identity",
  collaborators: [["Creative Director & Designer", "Alberto Soler"]],
  desc: "CHEFF is a fictional brand created as part of a university project. The challenge was to create a sandwich delivery brand that combines sustainability, convenience and a contemporary brand image. While building and developing the visual identity, the concept that emerged was based on friendly, childlike communication, using small illustrations as a graphic device." },
{ id: "embudoox", name: "Embudoox", year: 2023,
  galleryCount: 2,
  product: "Brandmark",
  collaborators: [["Creative Director", "Marc Ramos"], ["Designer", "Alberto Soler"]],
  desc: "EMBUDOOX is a digital marketing company based in Andorra, specialising in sales funnel strategy and development. Its visual and emotional identity is built around the concepts of success, performance and effectiveness. The challenge was to create a disruptive logo with a technological personality. The result is a construction in which infinity is part of the structure, a direct reference to the brand's values and its timelessness." },
{ id: "cmp-spain", name: "Spanish National Pastry Team", year: 2024,
  galleryCount: 1,
  product: "Brandmark",
  collaborators: [["Creative Director & Designer", "Alberto Soler"]],
  desc: "The brief for the Spanish National Pastry Team was to create a logo that identifies both the team's nationality and the world of pastry. The visual concept is based on illustrated minimalism and line: starting from the letters “ESP”, the logo builds a structure that evokes the classic silhouette of a cake. The three letters can also be separated to represent the colours of the Spanish flag." }];


/* Line under a project name (home + work grid): the first item of the
   localized product type, e.g. "Visual Identity, Packaging" → "Visual Identity". */
function projectType(tp, id) {
  const w = WORKS.find((x) => x.id === id);
  return w ? (tp(w, "product") || "").split(/\s*,\s*/)[0] : "";
}

/* Localized project name (only some projects translate theirs). */
function projectName(tp, id, fallback) {
  const w = WORKS.find((x) => x.id === id);
  return w ? tp(w, "name") : fallback;
}

/* =====================================================================
   HOME — matches the reference image
   ===================================================================== */
/* One home shot: a stack of the project's images, cross-fading through the
   rest in turn while hovered and settling back on the 1st on leave. */
const HOVER_HOLD_MS = 1150; // long enough to actually take each image in

/* Each shot ships as a width ladder so a phone never pulls the desktop file.
   The sources are 2:1, which sits between the slot's widest aspect (16/7) and
   its narrowest (4/3 on phones) — cover trims height at one and width at the
   other — so they are scaled whole rather than pre-cropped, and the framing
   holds at every breakpoint. */
const SHOT_WIDTHS = {
  "home-can-soler-1":   [480, 768, 1152, 1536],
  "home-can-soler-2":   [480, 768, 1152],
  "home-can-soler-3":   [480, 768, 1152],
  "home-iaia-1":        [480, 768, 1152, 1536],
  "home-iaia-2":        [480, 768, 1152],
  "home-iaia-3":        [480, 768, 1152],
  "home-saint-louis-1": [480, 768, 1152, 1536],
  "home-saint-louis-2": [480, 768, 1152],
  "home-saint-louis-3": [480, 768, 1152]
};
const SHOT_SIZES = "100vw";
const shotUrl = (n, w) => `/assets/home/${n}-${w}.webp`;
const shotSrc = (n) => shotUrl(n, SHOT_WIDTHS[n][SHOT_WIDTHS[n].length - 1]);
const shotSrcSet = (n) => SHOT_WIDTHS[n].map((w) => `${shotUrl(n, w)} ${w}w`).join(", ");

/* ---------------- Home reel ------------------------------------------
   Replaces the static hero: every project image in a shuffled loop, cut or
   cross-faded quickly, some frames in B&W. Only the frame on screen and the
   next one are ever requested, so the page never pulls the whole set at once.
   Logos on a flat background are shown whole (contain) rather than cropped. */
const REEL_HOLD_MS = 850;  // time each frame stays on screen (fades: 240ms, in CSS)
const REEL_BW_RATIO = 0.4; // share of frames shown in black & white

const REEL_FRAMES = [
  { src: "/assets/reel/can-soler-1.webp" },
  { src: "/assets/reel/can-soler-2.webp" },
  { src: "/assets/reel/can-soler-3.webp" },
  { src: "/assets/reel/can-soler-4.webp" },
  { src: "/assets/reel/can-soler-5.webp" },
  { src: "/assets/reel/can-soler-6.webp" },
  { src: "/assets/reel/can-soler-7.webp" },
  { src: "/assets/reel/can-soler-8.webp" },
  { src: "/assets/reel/cheff-1.webp" },
  { src: "/assets/reel/cheff-2.webp" },
  { src: "/assets/reel/cheff-3.webp" },
  { src: "/assets/reel/cmp-spain-1.webp" },
  { src: "/assets/reel/creative4funnel-1.webp" },
  { src: "/assets/reel/creative4funnel-2.webp" },
  { src: "/assets/reel/embudoox-1.webp" },
  { src: "/assets/reel/embudoox-2.webp", fit: "contain", bg: "#ffffff" },
  { src: "/assets/reel/iaia-1.webp" },
  { src: "/assets/reel/iaia-2.webp" },
  { src: "/assets/reel/iaia-3.webp" },
  { src: "/assets/reel/iaia-4.webp" },
  { src: "/assets/reel/main-cheff.webp", fit: "contain", bg: "#ffffff" },
  { src: "/assets/reel/main-cmp-spain.webp", fit: "contain", bg: "#e7e7e7" },
  { src: "/assets/reel/main-creative4funnel.webp", fit: "contain", bg: "#ffffff" },
  { src: "/assets/reel/main-embudoox.webp" },
  { src: "/assets/reel/main-iaia.webp" },
  { src: "/assets/reel/main-saint-louis.webp", fit: "contain", bg: "#ffffff" },
  { src: "/assets/reel/saint-louis-1.webp" },
  { src: "/assets/reel/saint-louis-2.webp" },
  { src: "/assets/reel/saint-louis-3.webp" },
  { src: "/assets/reel/saint-louis-4.webp" },
  { src: "/assets/reel/saint-louis-5.webp" },
  { src: "/assets/reel/saint-louis-6.webp" },
  ...Object.keys(SHOT_WIDTHS).map((n) => ({ src: shotSrc(n), srcSet: shotSrcSet(n) }))
];

/* Motion pieces. They open the reel (ONAMI, IAIA, Can Soler), always in colour and
   always played to the end, before the shuffled photos take over. The
   exports are re-encoded to standard-range BT.709 (they come out full-range,
   which Chrome over-saturates); the poster is their first frame, so nothing
   jumps when playback starts. */
const VIDEO_ONAMI = {
  video: "/assets/video/onami-hero.mp4",
  poster: "/assets/video/onami-hero-poster.webp"
};
const VIDEO_IAIA = {
  video: "/assets/video/iaia-brand-intro-portfolio.mp4",
  poster: "/assets/video/iaia-brand-intro-portfolio-poster.webp"
};
const VIDEO_CAN_SOLER = {
  video: "/assets/video/cansoler-logo-llena-desktop.mp4",
  poster: "/assets/video/cansoler-logo-llena-desktop-poster.webp"
};
const REEL_VIDEOS = [VIDEO_ONAMI, VIDEO_IAIA, VIDEO_CAN_SOLER];

/* Case-study layouts (the `layout` field on a WORKS entry). A video frame can
   carry `sound: true` (keeps its audio, adds the speaker toggle) and
   `aspect` (overrides the slot's crop, e.g. "16 / 9").
   A (default) — back bar, copy + main image, image carousel.
   B — A plus a full-width brand animation (`top`) under the back bar.
   C — B, with a video (`side`) in place of the main image and a full-width
       video (`bottom`, same footprint as `top`) in place of the carousel. */
const VIDEO_ONAMI_MESH = { video: "/assets/video/onami-mesh.mp4", poster: "/assets/video/onami-mesh-poster.webp" };
const VIDEO_ONAMI_SYMBOL = { video: "/assets/video/onami-symbol.mp4", poster: "/assets/video/onami-symbol-poster.webp" };

const CASE_VIDEOS = {
  "can-soler": {
    // A designed 16:9 composition (type and labels run to the edges), so it
    // keeps its full frame instead of the hero's 16:7 crop, on phones too.
    top: { video: "/assets/video/cansoler-sentits.mp4", poster: "/assets/video/cansoler-sentits-poster.webp", sound: true, aspect: "16 / 9" }
  },
  "iaia": {
    // Kinetic type running to the edges: full 16:9 frame, like Can Soler.
    top: { video: "/assets/video/iaia-burnt-creamy.mp4", poster: "/assets/video/iaia-burnt-creamy-poster.webp", sound: true, aspect: "16 / 9" }
  },
  "onami": {
    top: { video: "/assets/video/onami-manifesto.mp4", poster: "/assets/video/onami-manifesto-poster.webp", sound: true },
    side: VIDEO_ONAMI_SYMBOL,
    bottom: VIDEO_ONAMI_MESH
  }
};

/* Work-grid cards that play a (4:5) video instead of a still. */
const WORK_CARD_VIDEOS = {
  "onami": VIDEO_ONAMI_SYMBOL
};

/* Reduced motion drops the fast photo cuts but keeps the videos, which
   simply take turns. */
function buildReel() {
  if (mq("(prefers-reduced-motion: reduce)")) return REEL_VIDEOS.map((f) => ({ ...f }));
  const photos = REEL_FRAMES.slice();
  for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
  }
  return [
    ...REEL_VIDEOS.map((f) => ({ ...f, bw: false, fade: false })),
    ...photos.map((f) => ({
      ...f,
      bw: Math.random() < REEL_BW_RATIO,
      fade: Math.random() < 0.5
    }))
  ];
}

const preloadVideo = (src) => new Promise((resolve) => {
  const v = document.createElement("video");
  const done = () => {clearTimeout(t);resolve();};
  const t = setTimeout(done, 4000); // never hold the reel hostage to a slow network
  v.muted = true;
  v.preload = "auto";
  v.addEventListener("canplaythrough", done, { once: true });
  v.addEventListener("error", done, { once: true });
  v.src = src;
});

const preloadFrame = (f) => {
  if (f.video) return preloadVideo(f.video);
  const img = new Image();
  if (f.srcSet) {img.sizes = SHOT_SIZES;img.srcset = f.srcSet;}
  img.src = f.src;
  return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
};

/* Starts playback from script (muted first) rather than trusting autoplay
   alone; if the browser refuses — iOS Low Power Mode, for one — onBlocked
   runs so the caller can move on instead of sitting on a still poster. */
function usePlay(ref, onBlocked) {
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let live = true;
    v.muted = true;
    const p = v.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (live && err && err.name !== "AbortError" && onBlocked) onBlocked();
      });
    }
    return () => {live = false;};
  }, []);
}

function ReelVideo({ frame, className, onEnded }) {
  const ref = React.useRef(null);
  usePlay(ref, () => setTimeout(() => onEnded && onEnded(), REEL_HOLD_MS));
  return (
    <video
      ref={ref}
      className={`home-reel-img${className ? " " + className : ""}`}
      src={frame.video}
      poster={frame.poster}
      muted
      playsInline
      autoPlay
      preload="auto"
      disablePictureInPicture
      onEnded={onEnded}
      onError={onEnded} />);

}

function ReelFrame({ frame, className, onEnded }) {
  if (frame.video) return <ReelVideo frame={frame} className={className} onEnded={onEnded} />;
  return (
    <img
      className={`home-reel-img${frame.bw ? " is-bw" : ""}${frame.fit === "contain" ? " is-contain" : ""}${className ? " " + className : ""}`}
      style={frame.bg ? { background: frame.bg } : null}
      src={frame.src}
      srcSet={frame.srcSet}
      sizes={frame.srcSet ? SHOT_SIZES : undefined}
      alt=""
      decoding="async"
      draggable="false" />);

}

function HomeReel() {
  const [frames] = React.useState(buildReel);
  // `step` only ever grows and keys each frame element, so the frame fading
  // out keeps its own element: an ended video holds its last frame instead of
  // being remounted back at its first.
  const [shot, setShot] = React.useState({ step: 0, fadeFrom: null });
  const onEnded = React.useRef(() => {});

  React.useEffect(() => {
    if (frames.length < 2) return;
    const at = (s) => frames[s % frames.length];
    let timer = 0;
    let alive = true;
    let step = 0;
    let advancing = false;
    let nextReady = preloadFrame(at(1));

    // Photos hold for REEL_HOLD_MS; videos hand over when they end.
    const hold = () => {
      clearTimeout(timer);
      if (!at(step).video && !document.hidden) timer = setTimeout(advance, REEL_HOLD_MS);
    };
    function advance() {
      if (advancing) return;
      advancing = true;
      clearTimeout(timer);
      const from = step;
      nextReady.then(() => {
        if (!alive) return;
        advancing = false;
        step = from + 1;
        setShot({ step, fadeFrom: at(step).fade ? from : null });
        nextReady = preloadFrame(at(step + 1));
        hold();
      });
    }
    onEnded.current = advance;

    const onVisibility = () => document.hidden ? clearTimeout(timer) : hold();
    document.addEventListener("visibilitychange", onVisibility);
    hold();
    return () => {
      alive = false;
      clearTimeout(timer);
      onEnded.current = () => {};
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [frames]);

  const { step, fadeFrom } = shot;
  return (
    <div className="home-reel" aria-hidden="true">
      {fadeFrom !== null ?
      <ReelFrame key={fadeFrom} frame={frames[fadeFrom % frames.length]} /> :
      null}
      <ReelFrame
        key={step}
        frame={frames[step % frames.length]}
        className={fadeFrom !== null ? "is-fading" : ""}
        onEnded={() => onEnded.current()} />
    </div>);

}

const mq = (q) =>
typeof window.matchMedia === "function" && window.matchMedia(q).matches;

/* A video standing in as a shot's first frame: loops for as long as it is
   on the page, hover or not (the stills cross-fade over it). */
function ShotVideo({ frame, label, className }) {
  const ref = React.useRef(null);
  usePlay(ref);
  return (
    <video
      ref={ref}
      className={className}
      src={frame.video}
      poster={frame.poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      disablePictureInPicture
      aria-label={label}
      aria-hidden={label ? undefined : true} />);

}

/* A looping case-study video. `lazy` ones (below the fold) only fetch once
   they come within ~600px of the viewport; until then the poster shows.
   A frame with `sound: true` keeps its audio and gets a speaker toggle (no
   timeline). It tries to start with sound — allowed once the visitor has
   clicked on the site, which is how a case study is reached — and falls
   back to muted when the browser refuses (e.g. a direct page load). */
function CaseVideo({ frame, label, className, lazy }) {
  const { t } = useLang();
  const ref = React.useRef(null);
  const [near, setNear] = React.useState(!lazy);
  const [muted, setMuted] = React.useState(!frame.sound);

  React.useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver !== "function") {setNear(true);return;}
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {setNear(true);io.disconnect();}
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  React.useEffect(() => {
    const v = ref.current;
    if (!near || !v) return;
    let live = true;
    const playMuted = () => {
      v.muted = true;
      if (live) setMuted(true);
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    if (!frame.sound) {playMuted();return () => {live = false;};}
    v.muted = false;
    const p = v.play();
    if (p && p.catch) p.catch((err) => {if (live && err && err.name !== "AbortError") playMuted();});
    return () => {live = false;};
  }, [near]);

  const toggleSound = (e) => {
    e.stopPropagation();
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
    if (v.paused) {const p = v.play();if (p && p.catch) p.catch(() => {});}
  };

  const video =
  <video
    ref={ref}
    className={className}
    src={near ? frame.video : undefined}
    poster={frame.poster}
    muted={!frame.sound}
    loop
    playsInline
    autoPlay={near && !frame.sound}
    preload={near ? "auto" : "none"}
    disablePictureInPicture
    aria-label={label}
    aria-hidden={label ? undefined : true} />;

  if (!frame.sound) return video;
  return (
    <>
      {video}
      <button
        type="button"
        className="case-video-sound"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-label={muted ? t("A11Y.unmute") : t("A11Y.mute")}>
        {muted ? <I.SoundOff /> : <I.SoundOn />}
      </button>
    </>);

}

/* Several videos played one after the other in the same slot, looping as a
   whole (A → B → A …), cross-fading on the shot's usual opacity transition.
   Only the first one loads with the page; the rest get their source once the
   first is playing, so they never compete with the initial load. */
function SequenceVideo({ frames, label, className }) {
  const refs = React.useRef([]);
  const [active, setActive] = React.useState(0);
  const [armed, setArmed] = React.useState(1); // how many videos have a src yet

  React.useEffect(() => {
    const v = refs.current[active];
    if (!v) return;
    v.muted = true;
    try {v.currentTime = 0;} catch (e) {}
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, [active, armed]);

  const next = (i) => {
    if (i !== active) return;
    setArmed(frames.length);
    setActive((i + 1) % frames.length);
  };

  return frames.map((f, i) =>
  <video
    key={f.video}
    ref={(el) => {refs.current[i] = el;}}
    className={`${className}${i === active ? " is-on" : ""}`}
    src={i < armed ? f.video : undefined}
    poster={f.poster}
    muted
    playsInline
    preload="auto"
    disablePictureInPicture
    onPlaying={i === 0 ? () => setArmed(frames.length) : undefined}
    onEnded={() => next(i)}
    aria-label={i === 0 ? label : undefined}
    aria-hidden={i === 0 && label ? undefined : true} />
  );
}

function HomeShot({ frames, caseId, name: fallbackName, openCase }) {
  const { tp } = useLang();
  const name = projectName(tp, caseId, fallbackName);
  const [active, setActive] = React.useState(0);
  // Frames after the 1st only ever show on hover, so a touch device — which can
  // never trigger the rotation — is not made to download them. Resolved after
  // mount so the first paint is never held up by a media query.
  const [rotates, setRotates] = React.useState(false);
  const timer = React.useRef(null);

  React.useEffect(() => {
    setRotates(mq("(hover: hover) and (pointer: fine)") &&
    !mq("(prefers-reduced-motion: reduce)"));
  }, []);

  const shown = rotates ? frames : frames.slice(0, 1);

  const stop = () => {
    if (timer.current) {clearInterval(timer.current);timer.current = null;}
  };

  const start = () => {
    if (shown.length < 2) return;
    stop();
    setActive(1); // 2nd
    timer.current = setInterval(
      () => setActive((i) => (i + 1) % shown.length), // on through the rest, then the 1st, looping
      HOVER_HOLD_MS);

  };

  const reset = () => {stop();setActive(0);};

  React.useEffect(() => stop, []);

  return (
    <article
      className="home-shot home-reveal"
      onClick={() => openCase && openCase(caseId)}
      onMouseEnter={start}
      onMouseLeave={reset}
      onFocus={start}
      onBlur={reset}
      role="link"
      tabIndex="0"
      onKeyDown={(e) => {if (e.key === "Enter" && openCase) openCase(caseId);}}>

      <div className="home-shot-media">
        {shown.map((n, i) => n.sequence ?
        <SequenceVideo
          key="sequence"
          frames={n.sequence}
          label={i === 0 ? name : undefined}
          className="home-shot-img" /> :
        n.video ?
        <ShotVideo
          key={n.video}
          frame={n}
          label={i === 0 ? name : undefined}
          className={`home-shot-img${i === active ? " is-on" : ""}`} /> :

        <img
          key={n}
          src={shotSrc(n)}
          srcSet={shotSrcSet(n)}
          sizes={SHOT_SIZES}
          alt={i === 0 ? name : ""}
          aria-hidden={i > 0}
          className={`home-shot-img${i === active ? " is-on" : ""}`}
          decoding="async"
          /* The 1st frame is the one on screen and is preloaded from the
             document head; the hover frames wait their turn. */
          fetchpriority={i === 0 ? "high" : "low"}
          draggable="false" />
        )}
      </div>
      <div className="home-shot-caption">
        <h3 className="home-shot-name">{name}</h3>
        <p className="home-shot-type">{projectType(tp, caseId)}</p>
      </div>
    </article>);

}

function HomeScreen({ setScreen, openCase }) {
  const { t } = useLang();
  const revealRef = React.useRef(null);

  // Fade the shots + CTA in as they enter the viewport. Anyone who asked for
  // reduced motion (or has no IntersectionObserver) simply gets them visible.
  React.useEffect(() => {
    const root = revealRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll(".home-reveal"));
    if (!els.length) return;

    const reduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    let pending = els.slice();
    let raf = 0;

    const show = (el) => {
      el.classList.add("is-visible");
      pending = pending.filter((x) => x !== el);
      io.unobserve(el);
      if (!pending.length) cleanup();
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

    els.forEach((el) => io.observe(el));

    // Safety net: a jump scroll (End key, scrollbar drag, scroll restoration)
    // can skip every intersecting frame, so the observer never fires and the
    // element would stay invisible. Sweep anything already at or above the fold.
    const sweep = () => {
      raf = 0;
      pending.slice().forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) show(el);
      });
    };
    const onScroll = () => {if (!raf) raf = requestAnimationFrame(sweep);};
    window.addEventListener("scroll", onScroll, { passive: true });

    function cleanup() {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    }
    return cleanup;
  }, []);

  return (
    <>
      <div className="container">
        <HomeReel />
      </div>

      <div className="container home-manifesto">
        <p className="home-manifesto-text">{t("HOME.manifesto")}</p>
      </div>

      <div className="container home-shots" ref={revealRef}>
        {/* Motion-led shots are just their video: no stills on hover. */}
        <HomeShot
          caseId="onami"
          name="ONAMI"
          openCase={openCase}
          frames={[{ sequence: [VIDEO_ONAMI, VIDEO_ONAMI_MESH] }]} />

        <HomeShot
          caseId="can-soler"
          name="Can Soler"
          openCase={openCase}
          frames={[VIDEO_CAN_SOLER]} />

        <HomeShot
          caseId="iaia"
          name="IAIA"
          openCase={openCase}
          frames={[VIDEO_IAIA]} />

        <HomeShot
          caseId="saint-louis"
          name="Saint Louis"
          openCase={openCase}
          frames={["home-saint-louis-1", "home-saint-louis-2", "home-saint-louis-3"]} />

        <button
          type="button"
          className="home-work-cta home-reveal"
          onClick={() => setScreen("work")}>

          A SELECTION OF MY WORK
        </button>
      </div>
    </>);

}

/* =====================================================================
   WORK — project grid
   ===================================================================== */
/* Every project on one page, in a grid. Each card carries its caption —
   project name + project type, the same pair the home shots use — above the
   image rather than below it. */
function WorkGrid({ items, openCase, comingSoon }) {
  const { t, tp } = useLang();

  return (
    <div className="work-grid-section container">
      <div className="work-grid">
        {items.map((w) =>
        <article
          className="work-card"
          key={w.id}
          onClick={() => openCase(w.id)}
          role="link"
          tabIndex="0"
          aria-label={tp(w, "name")}
          onKeyDown={(e) => {if (e.key === "Enter") openCase(w.id);}}>

            <div className="work-card-caption">
              <h3 className="work-card-name">{tp(w, "name")}</h3>
              <p className="work-card-type">{projectType(tp, w.id)}</p>
            </div>
            <div className="work-card-image">
              {WORK_CARD_VIDEOS[w.id] ?
            <CaseVideo frame={WORK_CARD_VIDEOS[w.id]} className="work-card-video" /> :
            <image-slot
              id={`work-${w.id}`}
              src={w.image || ""}
              placeholder={t("IMG.work_card", { name: tp(w, "name") })}
              shape="rect"
              fit="cover">
            </image-slot>}
            </div>
          </article>
        )}

        {/* Placeholder for an unannounced project: no link, no case study. */}
        {comingSoon ?
        <article className="work-card work-card-soon" aria-label={t("WORK.coming_soon")}>
            <div className="work-card-caption" aria-hidden="true">
              <h3 className="work-card-name">&nbsp;</h3>
              <p className="work-card-type">&nbsp;</p>
            </div>
            <div className="work-card-image">
              <span className="work-card-soon-label">{t("WORK.coming_soon")}</span>
            </div>
          </article> :
        null}
      </div>
    </div>);

}

function WorkScreen({ openCase, setScreen }) {
  const identityProjects = WORKS.filter((w) => (w.section || "identity") === "identity");

  return (
    <section className="work-section">
      <div className="container work-section-head">
        <Breadcrumbs path={["home", "work"]} setScreen={setScreen} />
      </div>

      <WorkGrid items={identityProjects} openCase={openCase} comingSoon />
    </section>);

}

/* =====================================================================
   CASE STUDY — per-project detail page
   ===================================================================== */

/* Drop-target carousel used inside every case study. The number of slots is
   configurable per-project via `count` so projects with fewer assets can show
   a shorter carousel. */
function CaseGallery({ caseId, caseName, count }) {
  const { t } = useLang();
  const trackRef = React.useRef(null);

  const scrollByCard = (dir) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector(".case-gallery-card");
    const gap = parseFloat(getComputedStyle(t).columnGap || getComputedStyle(t).gap) || 24;
    const step = card ? card.offsetWidth + gap : t.clientWidth * 0.7;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Drag-to-scroll
  React.useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let down = false,startX = 0,startScroll = 0;
    const onDown = (e) => {
      // Don't hijack drag on the slot itself — it has its own drop UX
      if (e.target.closest("image-slot")) return;
      down = true;
      startX = e.clientX;startScroll = t.scrollLeft;
      t.classList.add("dragging");
    };
    const onMove = (e) => {
      if (!down) return;
      t.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = () => {down = false;t.classList.remove("dragging");};
    t.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      t.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="case-gallery-wrap">
        <div className="case-gallery-track" ref={trackRef}>
          {Array.from({ length: count }).map((_, i) => {
            const n = i + 1;
            return (
              <div className="case-gallery-card" key={n}>
                <image-slot
                  id={`case-${caseId}-${n}`}
                  placeholder={t("IMG.gallery", { name: caseName, n: String(n).padStart(2, "0") })}
                  shape="rect"
                  fit="cover">
                </image-slot>
              </div>);

          })}
        </div>
      </div>

      <div className="container carousel-controls case-gallery-controls">
        <button
          className="carousel-arrow"
          onClick={() => scrollByCard(-1)}
          aria-label={t("A11Y.prev_img")}>

          <I.ArrowLeftLg />
        </button>
        <button
          className="carousel-arrow"
          onClick={() => scrollByCard(1)}
          aria-label={t("A11Y.next_img")}>
          
          <I.ArrowRightLg />
        </button>
      </div>
    </>);

}

/* `stepCase` is the only navigation on this page that does NOT wear the page
   curtain: the prev/next pair at the foot reads as moving along one shelf of
   projects, not as leaving the page. `setScreen` is curtained like everywhere
   else. */
function CaseStudy({ caseId, setScreen, stepCase }) {
  const { t, tp } = useLang();
  const w = WORKS.find((x) => x.id === caseId) || WORKS[0];
  const idx = WORKS.findIndex((x) => x.id === caseId);
  const total = WORKS.length;
  // Linear navigation (not circular): no prev on the first, no next on the last.
  const prev = idx > 0 ? WORKS[idx - 1] : null;
  const next = idx < total - 1 ? WORKS[idx + 1] : null;

  const name = tp(w, "name");
  const collaborators = tp(w, "collaborators") || [];
  const videos = w.layout === "B" || w.layout === "C" ? CASE_VIDEOS[w.id] || {} : {};
  const product = tp(w, "product");

  return (
    <section className="case-study">
      <div className="container case-back">
        <button className="btn" onClick={() => setScreen("work")}>
          <I.ArrowLeftLg style={{ width: 16, height: 16 }} />
          {t("CASE.back")}
        </button>
        <div className="case-back-count">
          ({String(idx + 1).padStart(2, "0")}) <span style={{ color: "var(--gray)" }}>/ {String(total).padStart(2, "0")}</span>
        </div>
      </div>

      {videos.top ?
      <div className="container case-hero">
          <div className="case-hero-media" style={videos.top.aspect ? { aspectRatio: videos.top.aspect } : null}>
            {/* keyed by project so stepping between B/C projects restarts playback */}
            <CaseVideo key={w.id} frame={videos.top} label={name} className="case-hero-video" />
          </div>
        </div> :
      null}
      <div className="container case-layout">
        <div className="case-text">
          <h1 className="case-title">
            {name}
          </h1>
          {(tp(w, "desc") || "").split("\n\n").map((para, i) =>
          <p className="case-lede" key={i}>{para}</p>
          )}

          <div className="case-section case-details-block">
            <div className="case-section-head">{t("CASE.details_head")}</div>
            {product ? <div className="case-details-row case-details-product">{product}</div> : null}
            {collaborators.length ?
            <ul className="case-details-row case-details-collab">
                {collaborators.map(([role, person]) =>
              <li key={role + person}>
                    <span className="role">{role}:</span> <span className="person">{person}</span>
                  </li>
              )}
              </ul> :
            null}
          </div>
        </div>

        <div className="case-media">
          {videos.side ?
          <CaseVideo key={w.id} frame={videos.side} label={name} className="case-media-img case-media-video" /> :
          w.image ?
          <img src={w.image} alt={name} className="case-media-img" /> :

          <image-slot
            id={`case-main-${w.id}`}
            placeholder={t("IMG.case_main", { name })}
            shape="rect"
            fit="cover">
          </image-slot>
          }
        </div>
      </div>

      {videos.bottom ?
      <div className="container case-hero case-hero-bottom">
          <div className="case-hero-media">
            <CaseVideo key={w.id} frame={videos.bottom} className="case-hero-video" lazy />
          </div>
        </div> :
      <CaseGallery caseId={w.id} caseName={name} count={w.galleryCount || 4} />}

      <div className="container case-nav">
        {prev ? (
          <button className="case-nav-side" onClick={() => stepCase(prev.id)}>
            <span className="case-nav-name">← {tp(prev, "name")}</span>
          </button>
        ) : null}
        {next ? (
          <button className="case-nav-side right" onClick={() => stepCase(next.id)}>
            <span className="case-nav-name">{tp(next, "name")} →</span>
          </button>
        ) : null}
      </div>
    </section>);

}

/* =====================================================================
   ABOUT
   ===================================================================== */
function AboutScreen({ setScreen }) {
  const { t } = useLang();
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="page-crumbs">
          <Breadcrumbs path={["home", "about"]} setScreen={setScreen} />
        </div>
        <div className="about-grid">
          <div className="about-portrait bw-photo-bg">
            <image-slot
              id="about-portrait"
              src="/assets/about-placeholder.svg"
              placeholder={t("IMG.about")}
              shape="rect"
              fit="cover">
            </image-slot>
          </div>

          <div className="about-body">
            <h2 className="about-title">{t("ABOUT.title")}</h2>
            <p>{t("ABOUT.p1")}</p>
            <p>{t("ABOUT.p2")}</p>
            <p>{t("ABOUT.p3")}</p>
            <p>{t("ABOUT.p4")}</p>

            <h3 className="about-h" style={{ fontSize: "56px" }}>{t("ABOUT.h2")}</h3>

            <p>{t("ABOUT.p5")}</p>

            <div style={{ marginTop: 32 }}>
              <button className="btn" onClick={() => setScreen("contact")}>
                {t("ABOUT.cta")} <I.ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* =====================================================================
   CONTACT
   ===================================================================== */
function ContactScreen({ setScreen }) {
  const { t } = useLang();
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="page-crumbs">
          <Breadcrumbs path={["home", "contact"]} setScreen={setScreen} />
        </div>
        <div className="contact-grid">
          <div className="contact-side">
            <p>{t("CONTACT.intro")}</p>
            <div className="channels">
              <a href="mailto:work@albertosolerdesign.com">work@albertosolerdesign.com</a>
              <a href="https://linkedin.com/in/alberto-soler-alemany-22b45621b/" target="_blank" rel="noreferrer">{t("CONTACT.ch_linkedin")}</a>
            </div>
          </div>
          <div className="contact-form-wrap">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>);

}

/* =====================================================================
   LEGAL — Legal notice + Privacy policy (text-only pages)
   ===================================================================== */
function LegalSection({ h, children }) {
  return (
    <div className="legal-section">
      <h3 className="legal-h">{h}</h3>
      {children}
    </div>);

}

function LegalScreen() {
  const { t } = useLang();
  const rows = [
    ["LEGAL.k_owner", "Alberto Soler Alemany"],
    ["LEGAL.k_nif", "48134874X"],
    ["LEGAL.k_address", t("LEGAL.v_address")],
    ["LEGAL.k_email", "work@albertosolerdesign.com"],
    ["LEGAL.k_web", "albertosolerdesign.com"],
    ["LEGAL.k_activity", t("LEGAL.v_activity")],
  ];
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="legal-body">
          <h2 className="about-title">{t("LEGAL.title")}</h2>
          <p>{t("LEGAL.intro")}</p>
          <dl className="legal-data">
            {rows.map(([k, v]) =>
            <div key={k}><dt>{t(k)}</dt><dd>{v}</dd></div>
            )}
          </dl>
          {[1, 2, 3, 4].map((n) =>
          <LegalSection key={n} h={t(`LEGAL.s${n}_h`)}>
              <p>{t(`LEGAL.s${n}_p`)}</p>
            </LegalSection>
          )}
        </div>
      </div>
    </section>);

}

function PrivacyScreen() {
  const { t } = useLang();
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="legal-body">
          <h2 className="about-title">{t("PRIVACY.title")}</h2>
          {[1, 2, 3, 4, 5, 6].map((n) =>
          <LegalSection key={n} h={t(`PRIVACY.s${n}_h`)}>
              <p>{t(`PRIVACY.s${n}_p`)}</p>
            </LegalSection>
          )}
          <LegalSection h={t("PRIVACY.s7_h")}>
            <p>
              {t("PRIVACY.s7_a")}
              <a href="https://www.aepd.es" target="_blank" rel="noreferrer">www.aepd.es</a>
              {t("PRIVACY.s7_b")}
            </p>
          </LegalSection>
        </div>
      </div>
    </section>);

}

export { WORKS, HomeScreen, WorkScreen, CaseStudy, AboutScreen, ContactScreen, LegalScreen, PrivacyScreen };
