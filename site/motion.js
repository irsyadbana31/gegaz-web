import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const CINEMA_QUERY = "(min-width: 1024px) and (orientation: landscape) and (hover: hover) and (pointer: fine)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const REVEAL_SELECTOR = ".section-head, .split-row, .closing-inner, .manifesto-list, .turnkey-editorial, .location-card";
const PARALLAX_SELECTOR = [
  ".turnkey-frame-a",
  ".turnkey-frame-b",
  ".page-hero .hero-stage > .photo-box",
  ".split-media .photo-box",
  ".shipping-feature .photo-box"
].join(", ");

let lenis = null;
let tickerFn = null;
let ctx = null;
let mm = null;
let heroWebGL = null;
let activeCleanups = [];
let reducedRailCleanup = null;
let anchorHandler = null;
let dialogObserver = null;
let resizeObserver = null;
let refreshTimer = null;

function scheduleRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
}

function updateRailInstant() {
  const rail = document.querySelector(".scroll-rail");
  if (!rail) return;
  const extent = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const progress = Math.min(1, Math.max(0, scrollY / extent));
  rail.style.transform = "scaleX(" + progress + ")";
}

function startReducedRail() {
  stopReducedRail();
  let pending = false;
  function paint() {
    pending = false;
    updateRailInstant();
  }
  function schedule() {
    if (!pending) requestAnimationFrame(paint);
    pending = true;
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  paint();
  reducedRailCleanup = () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("pageshow", schedule);
    reducedRailCleanup = null;
  };
}

function stopReducedRail() {
  if (reducedRailCleanup) reducedRailCleanup();
}

// Keep the native picture on touch devices, including tablets with a trackpad.
function setupHeroWebGL() {
  const hero = document.querySelector(".hero-cinema");
  const finePointer = window.matchMedia(FINE_POINTER_QUERY);
  const canMount = () => finePointer.matches && !navigator.maxTouchPoints && !reduced.matches;
  if (!hero || !canMount()) return;
  let cancelled = false;
  import("./webgl.js")
    .then(({ mountHeroWebGL }) => {
      if (cancelled || !canMount()) return;
      heroWebGL = mountHeroWebGL(hero);
    })
    .catch(() => {});

  activeCleanups.push(() => {
    cancelled = true;
    if (heroWebGL) {
      heroWebGL.dispose();
      heroWebGL = null;
    }
  });
}

// Lazy-loaded Scroll-Driven 3D Kart Architecture stage (fetches kart3d.js + .glb ONLY within 600px of viewport)
function setupKart3D() {
  const section = document.querySelector("[data-kart3d]");
  if (!section || reduced.matches) return;

  const chaptersWrap = section.querySelector("[data-kart3d-chapters]");
  const chapters = [...section.querySelectorAll("[data-kart3d-chapter]")];
  const pills = [...section.querySelectorAll("[data-kart3d-jump]")];
  const badgeEl = section.querySelector("#kart3d-mode-badge");
  const fillEl = section.querySelector("#kart3d-progress-fill");
  if (!chaptersWrap || !chapters.length) return;

  let kart3d = null;
  let cancelled = false;
  let loadStarted = false;
  let currentChapter = 0;
  let latestProgress = 0;

  function syncBadgeText(idx) {
    if (!badgeEl) return;
    const key = "k3Badge" + idx;
    badgeEl.dataset.i18n = key;
    const lang = document.documentElement.lang === "en" ? "en" : "id";
    const copy = window.GEGAZ_PAGE_COPY?.[lang];
    if (copy && copy[key]) badgeEl.textContent = copy[key];
  }

  function setChapterUI(progress) {
    latestProgress = Math.max(0, Math.min(1, progress));
    if (fillEl) fillEl.style.transform = "scaleX(" + Math.max(0.06, latestProgress) + ")";
    const idx = Math.min(chapters.length - 1, Math.floor(latestProgress * chapters.length));
    if (idx !== currentChapter) {
      currentChapter = idx;
      chapters.forEach((ch, i) => ch.classList.toggle("is-active", i === idx));
      pills.forEach((pill, i) => {
        if (i === idx) pill.setAttribute("aria-current", "step");
        else pill.removeAttribute("aria-current");
      });
      syncBadgeText(idx);
    }
    section.setAttribute("data-kart3d-chapter-active", String(currentChapter));
    if (kart3d) kart3d.setProgress(latestProgress);
  }

  function startLoad() {
    if (loadStarted || cancelled || reduced.matches) return;
    loadStarted = true;
    import("./kart3d.js")
      .then(({ mountKart3D }) => {
        if (cancelled || reduced.matches) return;
        kart3d = mountKart3D(section);
        if (kart3d) kart3d.setProgress(latestProgress, true);
      })
      .catch(() => {});
  }

  // Only fetch 3D chunk + GLB when within 600px of viewport (zero Hero LCP impact)
  let loadIO = null;
  if ("IntersectionObserver" in window) {
    loadIO = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadIO.disconnect();
          loadIO = null;
          startLoad();
        }
      },
      { rootMargin: "600px 0px" }
    );
    loadIO.observe(section);
  } else {
    startLoad();
  }

  const lastChapter = chapters[chapters.length - 1];
  const st = ScrollTrigger.create({
    trigger: chaptersWrap,
    start: () => (window.innerWidth <= 1023 ? "top 62%" : "top 54%"),
    endTrigger: lastChapter,
    end: () => (window.innerWidth <= 1023 ? "bottom 68%" : "center 52%"),
    scrub: 0.6,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      setChapterUI(self.progress);
    }
  });

  const pillHandlers = pills.map((pill, idx) => {
    const onClick = () => {
      startLoad();
      const targetChapter = chapters[idx];
      if (!targetChapter) return;
      const offset = window.innerWidth <= 1023 ? -Math.round(window.innerHeight * 0.44 + 72) : -140;
      if (lenis) {
        lenis.scrollTo(targetChapter, { offset });
      } else {
        const y = Math.max(0, targetChapter.getBoundingClientRect().top + window.scrollY + offset);
        window.scrollTo({ top: y, behavior: "smooth" });
      }
      setChapterUI(idx / Math.max(1, chapters.length - 1));
    };
    pill.addEventListener("click", onClick);
    return () => pill.removeEventListener("click", onClick);
  });

  const onLangChange = () => syncBadgeText(currentChapter);
  document.addEventListener("gegaz:langchange", onLangChange);
  setChapterUI(0);

  activeCleanups.push(() => {
    cancelled = true;
    loadIO?.disconnect();
    loadIO = null;
    st.kill();
    pillHandlers.forEach((off) => off());
    document.removeEventListener("gegaz:langchange", onLangChange);
    if (kart3d) {
      kart3d.dispose();
      kart3d = null;
    }
  });
}

// Choreographed Hero entrance synced with preloader exit (or immediate on repeat visit)
function runHeroEntrance() {
  const hero = document.querySelector(".hero-cinema");
  const heading = hero?.querySelector(".hero-h1");
  const heroImg = hero?.querySelector("#hero-source-img");
  if (!hero || !heading || reduced.matches) return;

  function playReveal() {
    if (reduced.matches) return;
    if (heroImg && scrollY < innerHeight) {
      gsap.fromTo(
        heroImg,
        { scale: 1.12 },
        { scale: 1, duration: 1.05, ease: "power3.out", clearProps: "transform" }
      );
    }

    document.fonts.ready.then(() => {
      if (reduced.matches || scrollY > 40 || !heading.firstChild || heading.firstChild.nodeType !== Node.TEXT_NODE) return;

      const node = heading.firstChild;
      const range = document.createRange();
      const lines = [];
      for (const word of node.data.matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const top = Math.round(range.getBoundingClientRect().top);
        if (!lines.length || Math.abs(top - lines.at(-1).top) > 4) {
          lines.push({ top, words: [] });
        }
        lines.at(-1).words.push(word[0]);
      }
      if (!lines.length) return;

      const masks = lines.map(({ words }) => {
        const mask = document.createElement("span");
        const text = document.createElement("span");
        text.textContent = words.join(" ") + " ";
        mask.className = "line-mask";
        mask.append(text);
        return mask;
      });
      heading.replaceChildren(...masks);

      const spans = masks.map(mask => mask.firstElementChild);
      const aside = hero.querySelector(".hero-aside-col");
      const hud = hero.querySelector(".hero-hud");

      let finished = false;
      let tl = null;
      function finish() {
        if (finished) return;
        finished = true;
        if (tl) tl.kill();
        if (heading.firstChild === masks[0]) heading.replaceChildren(node);
        gsap.set([aside, hud].filter(Boolean), { clearProps: "transform" });
        window.removeEventListener("resize", finish);
        document.removeEventListener("gegaz:langchange", finish);
      }

      activeCleanups.push(finish);
      window.addEventListener("resize", finish);
      document.addEventListener("gegaz:langchange", finish);

      tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(
        spans,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.62,
          stagger: { amount: Math.min(0.24, (spans.length - 1) * 0.09), ease: "power2.out" },
          ease: "power3.out",
          clearProps: "transform"
        },
        0
      );
      if (aside) {
        tl.fromTo(aside, { y: 18 }, { y: 0, duration: 0.5, ease: "power3.out", clearProps: "transform" }, 0.14);
      }
      if (hud) {
        tl.fromTo(hud, { y: 14 }, { y: 0, duration: 0.45, ease: "power3.out", clearProps: "transform" }, 0.22);
      }
    });
  }

  if (document.documentElement.classList.contains("has-intro")) {
    const onExit = () => playReveal();
    document.addEventListener("gegaz:introexit", onExit, { once: true });
    activeCleanups.push(() => document.removeEventListener("gegaz:introexit", onExit));
  } else {
    playReveal();
  }
}

// Stage 3: Velocity-Reactive Oversized Kinetic Typography Ribbon
function setupKineticRibbon() {
  const track = document.querySelector("[data-kinetic-track]");
  if (!track || reduced.matches) return;
  const firstGroup = track.querySelector(".kinetic-group");
  if (!firstGroup) return;

  let offset = 0;
  let direction = -1;
  let boost = 0;
  const setSkew = gsap.quickTo(track, "skewX", { duration: 0.28, ease: "power3.out" });

  const st = ScrollTrigger.create({
    onUpdate: (self) => {
      const v = self.getVelocity();
      if (Math.abs(v) > 40) direction = v > 0 ? -1 : 1;
      boost = Math.min(4.5, Math.abs(v) / 650);
      const skew = Math.max(-3.5, Math.min(3.5, -v / 750));
      setSkew(skew);
    }
  });

  let lastTime = performance.now();
  const ribbonTick = () => {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const groupWidth = firstGroup.offsetWidth || 1200;
    const speed = (68 + boost * 130) * dt;
    offset += direction * speed;
    boost *= Math.exp(-5 * dt);

    if (offset <= -groupWidth) offset += groupWidth;
    else if (offset > 0) offset -= groupWidth;

    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
    if (boost < 0.05) setSkew(0);
  };

  gsap.ticker.add(ribbonTick);
  activeCleanups.push(() => {
    gsap.ticker.remove(ribbonTick);
    st.kill();
    gsap.set(track, { clearProps: "transform" });
  });
}

// Stage 3: Desktop pinned cinema + mobile/portrait swipe deck
function setupBuildStory() {
  const root = document.querySelector("[data-build-story]");
  if (!root) return;

  const viewport = root.querySelector("[data-story-viewport]");
  const track = root.querySelector("[data-story-track]");
  const scenes = [...root.querySelectorAll("[data-story-scene]")];
  const jumpBtns = [...root.querySelectorAll("[data-story-jump]")];
  const fills = jumpBtns.map(btn => btn.querySelector(".story-step-fill"));
  if (!viewport || !track || !scenes.length) return;

  function setActiveStep(idx, localProgress) {
    scenes.forEach((sc, i) => sc.classList.toggle("is-active", i === idx));
    jumpBtns.forEach((btn, i) => {
      if (i === idx) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
      btn.classList.toggle("is-complete", i < idx);
      const fill = fills[i];
      if (!fill) return;
      const ratio = i < idx ? 1 : i > idx ? 0 : Math.max(0.08, Math.min(1, localProgress));
      fill.style.transform = "scaleX(" + ratio + ")";
    });
  }

  mm = gsap.matchMedia();

  mm.add({ isCinema: CINEMA_QUERY, all: "all" }, (context) => {
    if (context.conditions.isCinema) {
      // Desktop landscape fine-pointer: Pinned Horizontal Scroll Cinema Track
      root.classList.add("is-horizontal");
      root.classList.remove("is-swipe-deck");

      const stage = root.querySelector(".story-sticky-stage");
      const getTravel = () => Math.max(1, track.scrollWidth - viewport.clientWidth + 48);

      const skewTo = gsap.quickTo(scenes, "skewX", { duration: 0.25, ease: "power3.out" });
      let skewResetTimer = null;

      const horizTween = gsap.to(track, {
        x: () => -getTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + Math.round(getTravel() * 0.92),
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const total = self.progress * scenes.length;
            const idx = Math.min(scenes.length - 1, Math.floor(total));
            const local = total - idx;
            setActiveStep(idx, local);

            const vel = self.getVelocity();
            const skew = Math.max(-4, Math.min(4, -vel / 650));
            skewTo(skew);
            clearTimeout(skewResetTimer);
            skewResetTimer = setTimeout(() => skewTo(0), 110);
          }
        }
      });

      // Inner image horizontal parallax + dual-photo wipes driven by containerAnimation
      scenes.forEach((scene) => {
        const imgs = scene.querySelectorAll(".story-media-layer img");
        if (imgs.length) {
          gsap.fromTo(
            imgs,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                containerAnimation: horizTween,
                start: "left right",
                end: "right left",
                scrub: true
              }
            }
          );
        }

        const wipe = scene.querySelector("[data-story-wipe]");
        const wipeLine = scene.querySelector("[data-story-wipe-line]");
        if (wipe) {
          const wTl = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              containerAnimation: horizTween,
              // Finish frame 02 before it settles in the reading position.
              start: scene.id === "story-step-2" ? "left 78%" : "left 62%",
              end: scene.id === "story-step-2" ? "left 32%" : "right 42%",
              scrub: 0.25
            }
          });
          wTl.fromTo(
            wipe,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 },
            0
          );
          if (wipeLine) {
            wTl.fromTo(wipeLine, { xPercent: 0 }, { xPercent: 100, ease: "none", duration: 1 }, 0);
            wTl.fromTo(wipeLine, { opacity: 0 }, { opacity: 0.78, ease: "none", duration: 0.08 }, 0);
            wTl.to(wipeLine, { opacity: 0, ease: "none", duration: 0.08 }, 0.92);
          }
        }
      });

      const st = horizTween.scrollTrigger;
      setActiveStep(0, 0.2);

      const onJump = (idx) => {
        if (!st) return;
        const targetProgress = scenes.length > 1 ? idx / (scenes.length - 1) : 0;
        const y = st.start + (st.end - st.start) * targetProgress;
        if (lenis) lenis.scrollTo(y, { duration: 0.75 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };

      const listeners = jumpBtns.map((btn, idx) => {
        const onClick = () => onJump(idx);
        const onKey = (e) => {
          let next = null;
          if (e.key === "ArrowRight") next = (idx + 1) % jumpBtns.length;
          else if (e.key === "ArrowLeft") next = (idx - 1 + jumpBtns.length) % jumpBtns.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = jumpBtns.length - 1;
          if (next !== null) {
            e.preventDefault();
            jumpBtns[next].focus();
            onJump(next);
          }
        };
        btn.addEventListener("click", onClick);
        btn.addEventListener("keydown", onKey);
        return () => {
          btn.removeEventListener("click", onClick);
          btn.removeEventListener("keydown", onKey);
        };
      });

      return () => {
        clearTimeout(skewResetTimer);
        listeners.forEach(off => off());
        root.classList.remove("is-horizontal");
        gsap.set(track, { clearProps: "transform" });
        scenes.forEach(scene => {
          gsap.set(scene, { clearProps: "transform" });
          const wipe = scene.querySelector("[data-story-wipe]");
          if (wipe) gsap.set(wipe, { clearProps: "clipPath" });
          const wipeLine = scene.querySelector("[data-story-wipe-line]");
          if (wipeLine) gsap.set(wipeLine, { clearProps: "transform,opacity" });
          scene.querySelectorAll("img").forEach(img => gsap.set(img, { clearProps: "transform" }));
        });
      };
    }

    // Native horizontal scrolling on touch and portrait layouts.
    root.classList.remove("is-horizontal");
    root.classList.add("is-swipe-deck");

    let activeIndex = -1;
    let scrollFrame = 0;

    function syncDeckActive() {
      scrollFrame = 0;
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      let best = 0;
      if (viewport.scrollLeft >= maxScroll - 8) {
        // The last card can reach the right edge before it reaches the center.
        best = scenes.length - 1;
      } else {
        const view = viewport.getBoundingClientRect();
        const center = view.left + view.width / 2;
        let bestDist = Infinity;
        scenes.forEach((scene, i) => {
          const rect = scene.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - center);
          if (distance < bestDist) {
            bestDist = distance;
            best = i;
          }
        });
      }
      if (activeIndex === best) return;
      activeIndex = best;
      setActiveStep(best, 1);
    }

    const onDeckScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(syncDeckActive);
    };
    viewport.addEventListener("scroll", onDeckScroll, { passive: true });
    viewport.addEventListener("scrollend", onDeckScroll);
    window.addEventListener("resize", onDeckScroll);
    viewport.scrollLeft = 0;
    syncDeckActive();

    const listeners = jumpBtns.map((btn, idx) => {
      const onClick = () => {
        const target = scenes[idx];
        if (!target) return;
        const left = idx === scenes.length - 1
          ? Math.max(0, viewport.scrollWidth - viewport.clientWidth)
          : target.getBoundingClientRect().left - scenes[0].getBoundingClientRect().left;
        viewport.scrollTo({ left, behavior: reduced.matches ? "auto" : "smooth" });
      };
      btn.addEventListener("click", onClick);
      return () => btn.removeEventListener("click", onClick);
    });

    return () => {
      cancelAnimationFrame(scrollFrame);
      viewport.removeEventListener("scroll", onDeckScroll);
      viewport.removeEventListener("scrollend", onDeckScroll);
      window.removeEventListener("resize", onDeckScroll);
      listeners.forEach(off => off());
      root.classList.remove("is-swipe-deck");
    };
  });
}

// Stage 3: Interactive Garage diagonal clip-path wipe + oversized kinetic wordmark glide
function setupInteractiveGarageMotion() {
  const root = document.querySelector("[data-garage]");
  if (!root || reduced.matches) return;
  const slides = [...root.querySelectorAll("[data-garage-slide]")];
  const wordmark = document.getElementById("garage-wordmark");
  const hud = root.querySelector(".garage-hud");

  const onGarageChange = (e) => {
    const { prev, next } = e.detail || {};
    if (prev === next || !slides[next]) return;
    const incoming = slides[next];
    const outgoing = slides[prev];

    slides.forEach((s, i) => {
      if (i !== prev && i !== next) {
        s.style.zIndex = "0";
        gsap.set(s, { clearProps: "clipPath,opacity" });
      }
    });

    if (outgoing) outgoing.style.zIndex = "1";
    incoming.style.zIndex = "2";
    const incomingImg = incoming.querySelector("img");

    gsap.fromTo(
      incoming,
      { clipPath: "polygon(100% 0%, 100% 0%, 84% 100%, 100% 100%)" },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.56,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(incoming, { clearProps: "clipPath" });
          if (outgoing) outgoing.style.zIndex = "0";
        }
      }
    );
    if (incomingImg) {
      gsap.fromTo(incomingImg, { scale: 1.08 }, { scale: 1, duration: 0.62, ease: "power3.out", clearProps: "transform" });
    }
    if (wordmark) {
      gsap.fromTo(wordmark, { x: next > prev ? -28 : 0, opacity: 0.02 }, { x: 0, opacity: 0.5, duration: 0.5, ease: "power3.out", clearProps: "transform" });
    }
    if (hud) {
      gsap.fromTo(hud, { y: 10 }, { y: 0, duration: 0.36, ease: "power2.out", clearProps: "transform" });
    }
  };

  document.addEventListener("gegaz:garagechange", onGarageChange);
  activeCleanups.push(() => {
    document.removeEventListener("gegaz:garagechange", onGarageChange);
    slides.forEach(s => { s.style.zIndex = ""; gsap.set(s, { clearProps: "clipPath" }); });
  });
}

// Stage 3: Desktop Fine-Pointer Custom Motorsport Cursor with Contextual Bilingual Pills
function setupMotorsportCursor() {
  if (reduced.matches || !matchMedia(FINE_POINTER_QUERY).matches) return;
  const cursor = document.getElementById("motorsport-cursor");
  const labelEl = document.getElementById("cursor-label");
  if (!cursor || !labelEl) return;

  const moveX = gsap.quickTo(cursor, "x", { duration: 0.16, ease: "power3.out" });
  const moveY = gsap.quickTo(cursor, "y", { duration: 0.16, ease: "power3.out" });
  let currentMode = "";

  function resolveLabel(mode) {
    const dict = window.GEGAZ_GET_COPY ? window.GEGAZ_GET_COPY() : {};
    const map = {
      explore: dict.cursorExplore || "EXPLORE",
      swipe: dict.cursorSwipe || "SWIPE",
      select: dict.cursorSelect || "SELECT",
      quote: dict.cursorQuote || "QUOTE"
    };
    return map[mode] || "";
  }

  function setMode(mode) {
    if (mode === currentMode) return;
    currentMode = mode;
    if (mode) {
      labelEl.textContent = resolveLabel(mode);
      cursor.dataset.mode = mode;
      cursor.classList.add("is-expanded");
    } else {
      cursor.classList.remove("is-expanded");
      delete cursor.dataset.mode;
    }
  }

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    document.documentElement.classList.add("has-custom-cursor");
    cursor.classList.add("is-visible");
    moveX(e.clientX);
    moveY(e.clientY);
    const target = e.target?.closest?.("[data-cursor]");
    setMode(target ? target.getAttribute("data-cursor") : "");
  };

  const onLeave = () => {
    cursor.classList.remove("is-visible", "is-expanded");
    currentMode = "";
  };

  const onLang = () => {
    if (currentMode) labelEl.textContent = resolveLabel(currentMode);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("mouseleave", onLeave);
  document.addEventListener("gegaz:langchange", onLang);

  activeCleanups.push(() => {
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("mouseleave", onLeave);
    document.removeEventListener("gegaz:langchange", onLang);
    document.documentElement.classList.remove("has-custom-cursor");
    cursor.classList.remove("is-visible", "is-expanded");
  });
}

// Products: gentle scroll-driven entrance + tab-open sweep on Wheel Rim Wipe (3139 -> 3178).
function setupRimCompareMotion() {
  const compare = document.querySelector("[data-rim-compare]");
  if (!compare || !compare._setWipe) return;

  const state = { pct: 35 };
  let activeTween = null;

  function runSweep() {
    if (reduced.matches || compare.dataset.userDragged === "true") return;
    if (activeTween) activeTween.kill();
    state.pct = 35;
    compare._setWipe(35);
    activeTween = gsap.to(state, {
      pct: 65,
      duration: 1.05,
      ease: "power2.inOut",
      onUpdate: () => {
        if (compare.dataset.userDragged === "true") {
          activeTween?.kill();
          return;
        }
        compare._setWipe(state.pct);
      }
    });
  }

  ScrollTrigger.create({
    trigger: "#hardware",
    start: "top 75%",
    once: true,
    onEnter: () => {
      const panel = compare.closest(".hw-panel");
      if (panel && !panel.hidden) runSweep();
    }
  });

  const onTabChange = e => {
    if (e.detail?.id === "tab-velg") runSweep();
  };
  document.addEventListener("gegaz:tabchange", onTabChange);

  activeCleanups.push(() => {
    if (activeTween) activeTween.kill();
    document.removeEventListener("gegaz:tabchange", onTabChange);
  });
}

// Factory: GPU-only ScrollTrigger frame-expansion pull-back reveal (3431 -> 3353, anchored Since 2009).
function setupFactoryPullbackReveal() {
  const frame = document.querySelector("[data-pullback-frame]");
  if (!frame) return;
  const detail = frame.querySelector("[data-pullback-detail]");
  const wide = frame.querySelector("[data-pullback-wide]");
  const detailImg = detail?.querySelector("img");
  const wideImg = wide?.querySelector("img");
  if (!detail || !wide) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: frame,
      start: "top 90%",
      end: "top 28%",
      scrub: 0.3,
      invalidateOnRefresh: true
    }
  });

  tl.fromTo(
    frame,
    { clipPath: "inset(4% 6% round 4px)" },
    { clipPath: "inset(0% 0% round 4px)", ease: "power2.out", duration: 1 },
    0
  );
  if (detailImg) {
    tl.fromTo(detailImg, { scale: 1.08 }, { scale: 1.0, ease: "none", duration: 0.55 }, 0);
  }
  tl.fromTo(
    wide,
    { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
    { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.55 },
    0.35
  );
  if (wideImg) {
    tl.fromTo(wideImg, { scale: 1.06 }, { scale: 1.0, ease: "power2.out", duration: 0.65 }, 0.35);
  }

  activeCleanups.push(() => {
    gsap.set([frame, wide], { clearProps: "clipPath,opacity" });
    if (detailImg) gsap.set(detailImg, { clearProps: "transform" });
    if (wideImg) gsap.set(wideImg, { clearProps: "transform" });
  });
}

function setupScrollRailAndParallax() {
  const rail = document.querySelector(".scroll-rail");
  if (rail) {
    gsap.fromTo(
      rail,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "max",
          scrub: true,
          invalidateOnRefresh: true
        }
      }
    );
  }

  const frames = document.querySelectorAll(PARALLAX_SELECTOR);
  frames.forEach(frame => {
    const img = frame.querySelector("img");
    if (!img) return;
    gsap.fromTo(
      img,
      { y: -22 },
      {
        y: 22,
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true
        }
      }
    );
  });
}

function setupHondaReveal() {
  const honda = document.querySelector(".case-editorial");
  if (!honda) return;
  const parts = [...honda.children];
  ScrollTrigger.create({
    trigger: honda,
    start: "top 88%",
    once: true,
    onEnter: () => {
      if (reduced.matches) return;
      gsap.fromTo(
        honda,
        { "--honda-rule": 0 },
        { "--honda-rule": 1, duration: 0.58, ease: "power3.out", clearProps: "--honda-rule" }
      );
      if (parts.length) {
        gsap.fromTo(
          parts,
          { y: 16 },
          {
            y: 0,
            duration: 0.48,
            stagger: { amount: 0.12, ease: "power2.out" },
            ease: "power3.out",
            clearProps: "transform"
          }
        );
      }
    }
  });
}

function setupSectionReveals() {
  const targets = document.querySelectorAll(REVEAL_SELECTOR);
  targets.forEach(el => {
    if (el.getBoundingClientRect().top <= innerHeight * 0.92) return;
    ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: () => {
        if (reduced.matches) return;
        gsap.fromTo(
          el,
          { y: 16 },
          { y: 0, duration: 0.48, ease: "power3.out", clearProps: "transform" }
        );
      }
    });
  });
}

function setupDialogScrollLock() {
  const dialogs = document.querySelectorAll("dialog");
  if (!dialogs.length) return;
  const syncDialog = () => {
    if (!lenis) return;
    const anyOpen = [...dialogs].some(d => d.open);
    if (anyOpen) lenis.stop();
    else lenis.start();
  };
  dialogObserver = new MutationObserver(syncDialog);
  dialogs.forEach(d => {
    dialogObserver.observe(d, { attributes: true, attributeFilter: ["open"] });
  });
}

// Desktop-only subtle magnetic hover on primary CTAs (fine pointer + no reduced motion).
function setupMagneticPrimaryCtas() {
  if (reduced.matches || !matchMedia(FINE_POINTER_QUERY).matches) return;
  const buttons = document.querySelectorAll(".btn-primary");
  buttons.forEach(btn => {
    const moveX = gsap.quickTo(btn, "x", { duration: 0.24, ease: "power3.out" });
    const moveY = gsap.quickTo(btn, "y", { duration: 0.24, ease: "power3.out" });
    const onMove = event => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      moveX(Math.max(-5, Math.min(5, relX * 5)));
      moveY(Math.max(-3, Math.min(3, relY * 3)));
    };
    const onLeave = () => {
      moveX(0);
      moveY(0);
    };
    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    btn.addEventListener("blur", onLeave);
    activeCleanups.push(() => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
      btn.removeEventListener("blur", onLeave);
      gsap.set(btn, { clearProps: "x,y,transform" });
    });
  });
}

function enableKinetic() {
  stopReducedRail();
  if (lenis || ctx) return;

  const finePointer = matchMedia(CINEMA_QUERY).matches;
  if (finePointer) {
    lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      prevent: node => Boolean(node.closest?.("dialog, [popover]:popover-open, .reel, [data-rim-compare], [data-story-viewport]"))
    });

    lenis.on("scroll", ScrollTrigger.update);
    tickerFn = time => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  }

  setupDialogScrollLock();

  anchorHandler = event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || !lenis) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -92 });
    if (history.pushState) history.pushState(null, "", hash);
  };
  document.addEventListener("click", anchorHandler);

  ctx = gsap.context(() => {
    setupHeroWebGL();
    runHeroEntrance();
    setupKineticRibbon();
    setupKart3D();
    setupBuildStory();
    setupInteractiveGarageMotion();
    setupMotorsportCursor();
    setupRimCompareMotion();
    setupFactoryPullbackReveal();
    setupScrollRailAndParallax();
    setupHondaReveal();
    setupSectionReveals();
    setupMagneticPrimaryCtas();
  });

  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
  }
  window.addEventListener("load", scheduleRefresh, { once: true });
  ScrollTrigger.refresh();
}

function disableKinetic() {
  activeCleanups.splice(0).forEach(fn => {
    try { fn(); } catch {}
  });
  if (heroWebGL) {
    heroWebGL.dispose();
    heroWebGL = null;
  }
  if (anchorHandler) {
    document.removeEventListener("click", anchorHandler);
    anchorHandler = null;
  }
  if (dialogObserver) {
    dialogObserver.disconnect();
    dialogObserver = null;
  }
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (mm) {
    mm.revert();
    mm = null;
  }
  if (ctx) {
    ctx.revert();
    ctx = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  startReducedRail();
}

function marquee() {
  const roster = document.querySelector(".roster");
  if (!roster) return;
  const list = roster.querySelector("ul");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      roster.querySelectorAll("img[loading='lazy']").forEach(img => { img.loading = "eager"; });
      io.disconnect();
    }, { rootMargin: "320px 0px" });
    io.observe(roster);
  }
  const repeat = list.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  repeat.removeAttribute("data-i18n-aria");
  list.after(repeat);
  const toggle = roster.querySelector("button");
  const iconPause = toggle.querySelector(".icon-pause");
  const iconPlay = toggle.querySelector(".icon-play");
  const label = toggle.lastElementChild;
  function sync() {
    list.parentElement.tabIndex = reduced.matches ? -1 : 0;
    toggle.hidden = reduced.matches;
    roster.classList.toggle("running", !reduced.matches);
  }
  toggle.addEventListener("click", () => {
    const paused = roster.classList.toggle("paused");
    if (iconPause) iconPause.toggleAttribute("hidden", paused);
    if (iconPlay) iconPlay.toggleAttribute("hidden", !paused);
    label.dataset.i18n = paused ? "playLogos" : "pauseLogos";
    label.textContent = window.GEGAZ_PAGE_COPY[document.documentElement.lang][label.dataset.i18n];
  });
  reduced.addEventListener("change", sync);
  sync();
}

export function startMotion() {
  marquee();
  function syncMotion() {
    if (reduced.matches) disableKinetic();
    else enableKinetic();
  }
  reduced.addEventListener("change", syncMotion);
  syncMotion();
}
