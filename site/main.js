/* Portfolio interactions. Plain JS, no build step. Slides also work by swipe without it. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* my games: arrows and counter; the track itself is native horizontal scroll */
  const track = document.querySelector(".slides"), pager = document.querySelector(".pager");
  if (track && pager) {
    const n = track.children.length, out = pager.querySelector("span");
    const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
    const now = () => Math.round(track.scrollLeft / step());
    const go = i => track.scrollTo({ left: ((i + n) % n) * step(), behavior: reduced ? "auto" : "smooth" });
    const [prev, next] = pager.querySelectorAll("button");
    prev.addEventListener("click", () => go(now() - 1));
    next.addEventListener("click", () => go(now() + 1));
    track.addEventListener("scroll", () => {
      const t = `${now() + 1} / ${n}`;
      if (out.textContent !== t) out.textContent = t;
    }, { passive: true });
  }

  /* looping previews play only while they are on screen */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !reduced) e.target.play().catch(() => {}); else e.target.pause();
  }), { rootMargin: "200px" });
  document.querySelectorAll("video[loop]").forEach(v => io.observe(v));
})();
