import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const REVEAL_SELECTOR = ".section-head, .split-row, .closing-inner, .pillars-grid, .turnkey-banner, .location-card";
const PARALLAX_SELECTOR = [
  ".filmstrip-lead-media",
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

// Measure the browser's balanced lines and animate each line out of a clip mask
// with an 80 ms stagger. Restore the original text node afterwards so resize and
// ID/EN language switches reflow cleanly.
function runHeroEntrance() {
  const heading = document.querySelector(".hero-h1");
  const hero = heading?.closest(".masthead-hero");
  const heroImg = hero?.querySelector(".hero-photo-wrap img");
  if (!heading || !hero || reduced.matches) return;

  if (heroImg && scrollY < innerHeight) {
    gsap.fromTo(
      heroImg,
      { scale: 1.05 },
      { scale: 1, duration: 0.85, ease: "power3.out" }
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
    const followTargets = [hero.querySelector(".hero-sub"), hero.querySelector(".hero-actions")].filter(Boolean);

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
      { yPercent: 115 },
      { yPercent: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", clearProps: "transform" },
      0
    );
    if (followTargets.length) {
      tl.fromTo(
        followTargets,
        { y: 14 },
        { y: 0, duration: 0.45, stagger: 0.08, ease: "power3.out", clearProps: "transform" },
        lines.length * 0.08
      );
    }
  });
}

// Home scroll narrative: pin hero stage into the capability strip on tablet/desktop
// while keeping native touch scroll un-trapped on narrow mobile viewports.
function setupPinnedHeroNarrative() {
  const heroStage = document.querySelector(".masthead-hero .hero-stage");
  if (!heroStage) return;
  const heroWrap = heroStage.querySelector(".hero-photo-wrap");
  const heroImg = heroWrap?.querySelector("img");
  const capabilityStrip = heroStage.querySelector(".telemetry-flush");
  if (!heroWrap || !heroImg || !capabilityStrip) return;

  mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroStage,
        start: "top 92px",
        end: "+=200",
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });
    tl.fromTo(heroImg, { y: -24 }, { y: 24, ease: "none" }, 0);
    tl.fromTo(capabilityStrip, { y: 18 }, { y: 0, ease: "none" }, 0);
  });

  mm.add("(max-width: 767px)", () => {
    gsap.fromTo(
      heroImg,
      { y: -24 },
      {
        y: 24,
        ease: "none",
        scrollTrigger: {
          trigger: heroWrap,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true
        }
      }
    );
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
      { y: -24 },
      {
        y: 24,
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
            { y: 28 },
            { y: 0, duration: 0.62, stagger: 0.11, ease: "power3.out", clearProps: "transform" }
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
          { "--honda-rule": 1, duration: 0.65, ease: "power3.out", clearProps: "--honda-rule" }
        );
        if (parts.length) {
          gsap.fromTo(
            parts,
            { y: 20 },
            { y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", clearProps: "transform" }
          );
        }
      }
    });
  }
}

function setupCountUpOnce() {
  const cells = document.querySelectorAll(".tele-val:not([data-no-count]), .case-big-num:not([data-no-count])");
  cells.forEach(cell => {
    ScrollTrigger.create({
      trigger: cell,
      start: "top 92%",
      once: true,
      onEnter: () => {
        if (reduced.matches) return;
        const finalText = cell.textContent;
        const match = finalText.match(/\d+/);
        if (!match) return;
        const digits = match[0];
        const target = Number(digits);
        if (!Number.isFinite(target) || target <= 0) return;

        // Keep the final digits in flow so unit suffixes never wrap mid-count.
        const [prefix, suffix] = finalText.split(digits);
        const slot = document.createElement("span");
        slot.className = "count-slot tabular";
        const label = document.createElement("span");
        label.textContent = digits;
        const display = document.createElement("span");
        display.setAttribute("aria-hidden", "true");
        display.textContent = "0".repeat(digits.length);
        slot.append(label, display);
        cell.replaceChildren(prefix, slot, suffix);

        const state = { value: 0 };
        let done = false;
        let tween = null;

        function restore(keepLangText) {
          if (done) return;
          done = true;
          if (tween) tween.kill();
          document.removeEventListener("gegaz:langchange", onLangChange);
          if (!keepLangText && display.isConnected) {
            cell.textContent = finalText;
          }
        }
        function onLangChange() {
          restore(true);
        }

        activeCleanups.push(() => restore(false));
        document.addEventListener("gegaz:langchange", onLangChange);

        tween = gsap.to(state, {
          value: target,
          duration: 0.85,
          ease: "power3.out",
          onUpdate: () => {
            if (!display.isConnected) {
              restore(true);
              return;
            }
            display.textContent = String(Math.floor(state.value)).padStart(digits.length, "0");
          },
          onComplete: () => restore(false)
        });
      }
    });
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
          { y: 18 },
          { y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform" }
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
    const moveX = gsap.quickTo(btn, "x", { duration: 0.28, ease: "power3.out" });
    const moveY = gsap.quickTo(btn, "y", { duration: 0.28, ease: "power3.out" });
    const onMove = event => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      moveX(Math.max(-6, Math.min(6, relX * 6)));
      moveY(Math.max(-4, Math.min(4, relY * 4)));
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

  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    prevent: node => Boolean(node.closest?.("dialog, [popover]:popover-open, .reel"))
  });

  lenis.on("scroll", ScrollTrigger.update);
  tickerFn = time => lenis.raf(time * 1000);
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  setupDialogScrollLock();

  anchorHandler = event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || !lenis) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -100 });
    if (history.pushState) history.pushState(null, "", hash);
  };
  document.addEventListener("click", anchorHandler);

  ctx = gsap.context(() => {
    runHeroEntrance();
    setupPinnedHeroNarrative();
    setupScrollRailAndParallax();
    setupProductCardsAndHondaReveal();
    setupCountUpOnce();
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
  const repeat = list.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  repeat.removeAttribute("data-i18n-aria");
  list.after(repeat);
  const toggle = roster.querySelector("button");
  const label = toggle.lastElementChild;
  function sync() {
    list.parentElement.tabIndex = reduced.matches ? -1 : 0;
    toggle.hidden = reduced.matches;
    roster.classList.toggle("running", !reduced.matches);
  }
  toggle.addEventListener("click", () => {
    const paused = roster.classList.toggle("paused");
    toggle.firstElementChild.textContent = paused ? "▶" : "Ⅱ";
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
