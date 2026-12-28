// Supports both the Home filmstrip reel (01/04) and Factory fabrication reel (01/05).
// The original photo links also work directly without JavaScript.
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
    if (!shots.length) return;
    const format = n => String(n).padStart(2, "0");
    let current = 0;
    const center = shot => shot.offsetLeft + (shot.offsetWidth - reel.clientWidth) / 2;

    function select(index) {
      current = index;
      counter.textContent = format(index + 1) + "/" + format(shots.length);
      shots.forEach((shot, i) => {
        shot.tabIndex = i === index ? 0 : -1;
        shot.toggleAttribute("data-current", i === index);
      });
    }

    function go(index, focus = false) {
      select((index + shots.length) % shots.length);
      const shot = shots[current];
      reel.scrollTo({
        left: center(shot),
        behavior: reduced.matches ? "auto" : "smooth"
      });
      if (focus) shot.focus({ preventScroll: true });
    }

    function sync() {
      const distance = shot => Math.abs(center(shot) - reel.scrollLeft);
      const nearest = shots.reduce((a, b) => (distance(a) < distance(b) ? a : b));
      if (nearest !== shots[current]) select(shots.indexOf(nearest));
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

    // Backdrop click closes dialog cleanly
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => shots[current].focus({ preventScroll: true }));

    nav.hidden = false;
    select(0);
  });
}
