const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// Measure the browser's balanced lines. Restore the original text after the
// entrance so it can reflow freely on resize or a language change.
async function revealHeading() {
  const heading = document.querySelector(".hero-h1");
  if (!heading || reduced.matches) return;
  await document.fonts.ready;
  if (reduced.matches || scrollY || !heading.firstChild) return;

  const node = heading.firstChild;
  const range = document.createRange();
  const lines = [];
  for (const word of node.data.matchAll(/\S+/g)) {
    range.setStart(node, word.index);
    range.setEnd(node, word.index + word[0].length);
    const top = range.getBoundingClientRect().top;
    if (top !== lines.at(-1)?.top) lines.push({ top, words: [] });
    lines.at(-1).words.push(word[0]);
  }
  const masks = lines.map(({ words }, index) => {
    const mask = document.createElement("span");
    const text = document.createElement("span");
    text.textContent = words.join(" ") + " ";
    text.style.animationDelay = index * 80 + "ms";
    mask.className = "line-mask";
    mask.append(text);
    return mask;
  });
  heading.replaceChildren(...masks);
  const hero = heading.closest(".masthead-hero");
  hero.style.setProperty("--follow", lines.length * 80 + "ms");
  hero.classList.add("intro");
  function finish() {
    if (heading.firstChild === masks[0]) heading.replaceChildren(node);
    hero.classList.remove("intro");
    window.removeEventListener("resize", finish);
    reduced.removeEventListener("change", finish);
  }
  window.addEventListener("resize", finish);
  reduced.addEventListener("change", finish);
  setTimeout(finish, 600 + lines.length * 80);
}

function trackPage() {
  const rail = document.querySelector(".scroll-rail");
  const frames = [...document.querySelectorAll(".hero-stage > .photo-box, .filmstrip-lead-media")];
  let pending = false;
  function paint() {
    pending = false;
    const extent = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / extent));
    const shifts = frames.map(frame => {
      const { top, height } = frame.getBoundingClientRect();
      const fraction = (innerHeight - top) / (innerHeight + height);
      return (Math.max(0, Math.min(1, fraction)) * 2 - 1) * 20;
    });
    rail.style.transform = "scaleX(" + progress + ")";
    frames.forEach((frame, i) => frame.style.setProperty("--shift", shifts[i].toFixed(2) + "px"));
  }
  function schedule() {
    if (!pending) requestAnimationFrame(paint);
    pending = true;
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(document.body);
  paint();
}

function countOnce() {
  const cells = document.querySelectorAll(".tele-val, .case-big-num");
  if (!cells.length || reduced.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches) continue;
      const final = target.textContent;
      const [digits] = final.match(/\d+/);
      // Keep the final digits in flow. Some fonts have narrower ones even
      // with tabular-nums, which could wrap the unit suffix mid-count.
      const [prefix, suffix] = final.split(digits);
      const slot = document.createElement("span");
      slot.className = "count-slot";
      const label = document.createElement("span");
      label.textContent = digits;
      const display = document.createElement("span");
      display.setAttribute("aria-hidden", "true");
      slot.append(label, display);
      target.replaceChildren(prefix, slot, suffix);
      const start = performance.now();
      function tick(now) {
        if (!display.isConnected) return;
        const t = Math.max(0, (now - start) / 850);
        if (t >= 1 || reduced.matches) {
          target.textContent = final;
          return;
        }
        const value = Math.floor(Number(digits) * (1 - (1 - t) ** 3));
        display.textContent = String(value).padStart(2, "0");
        requestAnimationFrame(tick);
      }
      tick(start);
    }
  }, { threshold: 0.2 });
  cells.forEach(cell => observer.observe(cell));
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
  trackPage();
  revealHeading();
  countOnce();
  marquee();
}
