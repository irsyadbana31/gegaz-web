// Supports both the Home filmstrip reel (01/04) and Factory fabrication reel (01/05).
// Slides align flush left on desktop/tablet and bleed cleanly right; links work without JS.
export function setupReel() {
  const roots = document.querySelectorAll("[data-reel-root]");
  if (!roots.length) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  roots.forEach(root => {
    const reel = root.querySelector("[data-reel]");
    const prev = root.querySelector("[data-reel-prev]");
    const next = root.querySelector("[data-reel-next]");
    const counter = root.querySelector("[data-reel-position]");
    const nav = root.querySelector("[data-reel-nav]");
    const dialog = root.querySelector("[data-reel-lightbox]");
    if (!reel || !prev || !next || !counter || !nav || !dialog) return;

    const shots = [...reel.querySelectorAll("a")];
    const figures = [...reel.querySelectorAll("figure")];
    if (!shots.length) return;
    const segments = [...root.querySelectorAll("[data-reel-seg]")];
    const format = n => String(n).padStart(2, "0");
    let current = 0;

    const targetLeft = idx => figures[idx].offsetParent === reel
      ? figures[idx].offsetLeft
      : Math.max(0, figures[idx].offsetLeft - reel.offsetLeft);

    function select(index) {
      current = index;
      counter.textContent = format(index + 1) + "/" + format(shots.length);
      shots.forEach((shot, i) => {
        shot.tabIndex = i === index ? 0 : -1;
        shot.toggleAttribute("data-current", i === index);
      });
      segments.forEach((seg, i) => {
        seg.toggleAttribute("data-active", i === index);
      });
    }

    function go(index, focus = false) {
      select((index + shots.length) % shots.length);
      reel.scrollTo({
        left: targetLeft(current),
        behavior: reduced.matches ? "auto" : "smooth"
      });
      if (focus) shots[current].focus({ preventScroll: true });
    }

    function sync() {
      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < figures.length; i++) {
        const d = Math.abs(targetLeft(i) - reel.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      if (best !== current) select(best);
    }

    let settle;
    reel.addEventListener("scroll", () => {
      clearTimeout(settle);
      settle = setTimeout(sync, 100);
    }, { passive: true });

    prev.addEventListener("click", () => go(current - 1));
    next.addEventListener("click", () => go(current + 1));

    root.addEventListener("keydown", event => {
      if (dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
      const destination = {
        ArrowLeft: current - 1,
        ArrowRight: current + 1,
        Home: 0,
        End: shots.length - 1
      };
      if (!Object.hasOwn(destination, event.key)) return;
      event.preventDefault();
      go(destination[event.key], reel.contains(event.target));
    });

    shots.forEach((shot, i) => {
      shot.addEventListener("click", event => {
        if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        if (i !== current) go(i);
        const image = new Image();
        image.alt = shot.querySelector("img").alt;
        image.src = shot.href;
        dialog.querySelector(".zoom-photo").replaceChildren(image);
        dialog.querySelector("figcaption").textContent = shot.nextElementSibling.textContent;
        dialog.showModal();
      });
    });

    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => shots[current].focus({ preventScroll: true }));

    nav.hidden = false;
    clearTimeout(settle);
    reel.style.scrollBehavior = "auto";
    reel.scrollLeft = 0;
    reel.style.scrollBehavior = "";
    select(0);
  });
}
