// The original photo links also work without JavaScript.
export function setupReel() {
  const reel = document.getElementById("reel");
  if (!reel) return;
  const shots = [...reel.querySelectorAll("a")];
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const counter = document.getElementById("position");
  const dialog = document.getElementById("lightbox");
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
    reel.scrollTo({ left: center(shot) });
    if (focus) shot.focus({ preventScroll: true });
  }

  function sync() {
    const distance = shot => Math.abs(center(shot) - reel.scrollLeft);
    const nearest = shots.reduce((a, b) => distance(a) < distance(b) ? a : b);
    if (nearest !== shots[current]) select(shots.indexOf(nearest));
  }
  let settle;
  reel.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(sync, 100);
  }, { passive: true });
  prev.addEventListener("click", () => go(current - 1));
  next.addEventListener("click", () => go(current + 1));
  document.getElementById("fabrikasi").addEventListener("keydown", event => {
    if (dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
    const destination = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: shots.length - 1 };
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
  dialog.addEventListener("close", () => shots[current].focus({ preventScroll: true }));
  document.querySelector(".reel-nav").hidden = false;
  select(0);
}
