import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const CINEMA_QUERY = "(min-width: 1024px) and (orientation: landscape) and (hover: hover) and (pointer: fine)";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const REVEAL_SELECTOR = ".section-head, .split-row, .closing-inner, .pillars-grid, .turnkey-banner, .location-card";
const PARALLAX_SELECTOR = [
  ".masthead-hero .hero-photo-wrap",
  ".product-card .photo-box",
  ".turnkey-media-col .photo-box",
  ".page-hero .hero-stage > .photo-box",
  ".split-media .photo-box",
  ".shipping-feature .photo-box"
].join(", ");

let lenis = null;
let tickerFn = null;
let ctx = null;
let mm = null;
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

// Choreographed hero entrance: lead H1 lines rise first with shrinking stagger,
// support subtitle and CTAs overlap gently, decoration stays static.
function runHeroEntrance() {
  const heading = document.querySelector(".hero-h1");
  const hero = heading?.closest(".masthead-hero");
  const heroImg = hero?.querySelector(".hero-photo-wrap img");
  if (!heading || !hero || reduced.matches || !matchMedia(CINEMA_QUERY).matches) return;

  if (heroImg && scrollY < innerHeight) {
    gsap.fromTo(
      heroImg,
      { scale: 1.045 },
      { scale: 1, duration: 0.8, ease: "power3.out" }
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
    const sub = hero.querySelector(".hero-sub");
    const actions = hero.querySelector(".hero-actions");
    const followTargets = [sub, actions].filter(Boolean);

    let finished = false;
    let tl = null;
    function finish() {
      if (finished) return;
      finished = true;
      if (tl) tl.kill();
      if (heading.firstChild === masks[0]) heading.replaceChildren(node);
      gsap.set(followTargets, { clearProps: "transform" });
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
        duration: 0.52,
        stagger: { amount: Math.min(0.2, (spans.length - 1) * 0.085), ease: "power2.out" },
        ease: "power3.out",
        clearProps: "transform"
      },
      0
    );
    if (sub) {
      tl.fromTo(
        sub,
        { y: 12 },
        { y: 0, duration: 0.42, ease: "power3.out", clearProps: "transform" },
        0.12
      );
    }
    if (actions) {
      tl.fromTo(
        actions,
        { y: 8 },
        { y: 0, duration: 0.38, ease: "power3.out", clearProps: "transform" },
        0.18
      );
    }
  });
}

// Path A: Sticky Full-Screen Build Story (01 - 05) with non-linear plateau pacing.
function setupBuildStory() {
  const track = document.querySelector("[data-build-story]");
  if (!track) return;

  const scenes = [...track.querySelectorAll("[data-story-scene]")];
  const jumpBtns = [...track.querySelectorAll("[data-story-jump]")];
  const fills = jumpBtns.map(btn => btn.querySelector(".story-step-fill"));
  if (!scenes.length) return;

  function setActiveStep(idx, localProgress) {
    jumpBtns.forEach((btn, i) => {
      if (i === idx) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
      const fill = fills[i];
      if (!fill) return;
      const ratio = i < idx ? 1 : i > idx ? 0 : Math.max(0.08, Math.min(1, localProgress));
      fill.style.transform = "scaleX(" + ratio + ")";
    });
  }

  mm = gsap.matchMedia();

  mm.add({ isCinema: CINEMA_QUERY, all: "all" }, (context) => {
    if (context.conditions.isCinema) {
      // Desktop landscape fine-pointer: sticky scrubbed cinema stage with plateau holds
      track.classList.add("is-scrubbed");
      track.classList.remove("is-mobile-flow");

      const stage = track.querySelector(".story-sticky-stage");

      // Initialize stacking order and starting clip states
      scenes.forEach((scene, i) => {
        scene.style.zIndex = String(i + 1);
        if (i === 0) {
          gsap.set(scene, { clipPath: "inset(0% 0% 0% 0%)" });
        } else {
          gsap.set(scene, { clipPath: "inset(100% 0% 0% 0%)" });
        }
        const wipe = scene.querySelector("[data-story-wipe]");
        if (wipe) gsap.set(wipe, { clipPath: "inset(0% 100% 0% 0%)" });
        const wipeLine = scene.querySelector("[data-story-wipe-line]");
        if (wipeLine) gsap.set(wipeLine, { xPercent: 0, opacity: 0 });
        const baseImg = scene.querySelector(".story-media-base img");
        if (baseImg) gsap.set(baseImg, { scale: i === 0 ? 1.04 : 1.06 });
        const wipeImg = wipe?.querySelector("img");
        if (wipeImg) gsap.set(wipeImg, { scale: 1.05 });
      });

      // 5 normalized chapters [0..5] with reading plateaus and mid-scene wipes
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: () => "+=" + Math.max(1, track.offsetHeight - (stage?.offsetHeight || innerHeight)),
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const total = self.progress * scenes.length;
            const idx = Math.min(scenes.length - 1, Math.floor(total));
            const local = total - idx;
            setActiveStep(idx, local);
          }
        }
      });

      scenes.forEach((scene, i) => {
        const start = i;
        const baseImg = scene.querySelector(".story-media-base img");
        const wipe = scene.querySelector("[data-story-wipe]");
        const wipeLine = scene.querySelector("[data-story-wipe-line]");
        const wipeImg = wipe?.querySelector("img");

        if (i === 0) {
          if (baseImg) tl.to(baseImg, { scale: 1, duration: 0.7, ease: "none" }, 0);
          // Hold plateau through 1.0
          tl.to({}, { duration: 0.3 }, 0.7);
        } else {
          // Reveal scene via vertical clip wipe
          tl.to(scene, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.24, ease: "power2.out" }, start);
          if (baseImg) tl.to(baseImg, { scale: 1, duration: 0.32, ease: "power2.out" }, start);
          // Reading plateau: 0.24 -> 0.48
          if (wipe) {
            tl.to(wipe, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.28, ease: "power2.inOut" }, start + 0.48);
            if (wipeLine) {
              tl.fromTo(wipeLine, { xPercent: 0 }, { xPercent: 100, duration: 0.28, ease: "power2.inOut" }, start + 0.48);
              tl.to(wipeLine, { opacity: 0.75, duration: 0.04, ease: "none" }, start + 0.48);
              tl.to(wipeLine, { opacity: 0, duration: 0.04, ease: "none" }, start + 0.72);
            }
            if (wipeImg) tl.to(wipeImg, { scale: 1, duration: 0.3, ease: "power2.out" }, start + 0.48);
          }
          // Hold final plateau through start + 1.0
          tl.to({}, { duration: 0.24 }, start + 0.76);
        }
      });

      const st = tl.scrollTrigger;
      setActiveStep(0, 0.15);

      const onJump = idx => {
        if (!st) return;
        const targetProgress = Math.min(0.96, (idx + 0.38) / scenes.length);
        const y = st.start + (st.end - st.start) * targetProgress;
        if (lenis) lenis.scrollTo(y, { duration: 0.75 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };

      const listeners = jumpBtns.map((btn, idx) => {
        const onClick = () => onJump(idx);
        const onKey = e => {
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
        listeners.forEach(off => off());
        track.classList.remove("is-scrubbed");
        scenes.forEach(scene => {
          scene.style.zIndex = "";
          gsap.set(scene, { clearProps: "clipPath" });
          const wipe = scene.querySelector("[data-story-wipe]");
          if (wipe) gsap.set(wipe, { clearProps: "clipPath" });
          const wipeLine = scene.querySelector("[data-story-wipe-line]");
          if (wipeLine) gsap.set(wipeLine, { clearProps: "transform,opacity" });
          scene.querySelectorAll("img").forEach(img => gsap.set(img, { clearProps: "transform" }));
        });
      };
    }

    // Mobile, portrait tablet, phone Desktop-site mode, and touch devices: stacked flow
    track.classList.remove("is-scrubbed");
    track.classList.add("is-mobile-flow");

    scenes.forEach((scene, i) => {
      const wipe = scene.querySelector("[data-story-wipe]");
      const wipeLine = scene.querySelector("[data-story-wipe-line]");
      if (wipe) {
        const wipeTl = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 68%",
            end: "bottom 42%",
            scrub: 0.25,
            invalidateOnRefresh: true
          }
        });
        wipeTl.fromTo(
          wipe,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 },
          0
        );
        if (wipeLine) {
          wipeTl.fromTo(wipeLine, { xPercent: 0 }, { xPercent: 100, ease: "none", duration: 1 }, 0);
          wipeTl.fromTo(wipeLine, { opacity: 0 }, { opacity: 0.75, ease: "none", duration: 0.08 }, 0);
          wipeTl.to(wipeLine, { opacity: 0, ease: "none", duration: 0.08 }, 0.92);
        }
      }
      ScrollTrigger.create({
        trigger: scene,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: () => setActiveStep(i, 1),
        onEnterBack: () => setActiveStep(i, 1)
      });
    });

    setActiveStep(0, 1);

    const listeners = jumpBtns.map((btn, idx) => {
      const onClick = () => {
        const target = scenes[idx];
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveStep(idx, 1);
      };
      btn.addEventListener("click", onClick);
      return () => btn.removeEventListener("click", onClick);
    });

    return () => {
      listeners.forEach(off => off());
      track.classList.remove("is-mobile-flow");
      scenes.forEach(scene => {
        const wipe = scene.querySelector("[data-story-wipe]");
        if (wipe) gsap.set(wipe, { clearProps: "clipPath" });
        const wipeLine = scene.querySelector("[data-story-wipe-line]");
        if (wipeLine) gsap.set(wipeLine, { clearProps: "transform,opacity" });
      });
    };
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

function setupProductCardsAndHondaReveal() {
  const grid = document.querySelector(".product-grid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".product-card")];
    if (cards.length) {
      ScrollTrigger.create({
        trigger: grid,
        start: "top 88%",
        once: true,
        onEnter: () => {
          if (reduced.matches) return;
          gsap.fromTo(
            cards,
            { y: 22 },
            {
              y: 0,
              duration: 0.54,
              stagger: { amount: 0.16, ease: "power2.out" },
              ease: "power3.out",
              clearProps: "transform"
            }
          );
        }
      });
    }
  }

  const honda = document.querySelector(".case-editorial");
  if (honda) {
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
  if (reduced.matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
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
      prevent: node => Boolean(node.closest?.("dialog, [popover]:popover-open, .reel, [data-rim-compare]"))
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
    runHeroEntrance();
    setupBuildStory();
    setupRimCompareMotion();
    setupFactoryPullbackReveal();
    setupScrollRailAndParallax();
    setupProductCardsAndHondaReveal();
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
