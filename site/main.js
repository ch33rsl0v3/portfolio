/* Portfolio interactions. Plain JS, no build step. Slides also work by swipe without it. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* my games: arrows and counter; the track itself is native horizontal scroll */
  const track = document.querySelector(".slides"), pager = document.querySelector(".pager");
  if (track && pager) {
    const slides = [...track.children], n = slides.length, out = pager.querySelector("span");
    const max = () => track.scrollWidth - track.clientWidth;
    const now = () => Math.round(track.scrollLeft / (max() || 1) * (n - 1));
    const go = i => track.scrollTo({ left: ((i + n) % n) / (n - 1) * max(), behavior: reduced ? "auto" : "smooth" });
    const mark = () => {
      const i = now(), t = `${i + 1} / ${n}`;
      if (out.textContent !== t) out.textContent = t;
      slides.forEach((s, k) => s.classList.toggle("off", k !== i));
    };
    const [prev, next] = pager.querySelectorAll("button");
    prev.addEventListener("click", () => go(now() - 1));
    next.addEventListener("click", () => go(now() + 1));
    slides.forEach((s, k) => s.addEventListener("click", () => { if (s.classList.contains("off")) go(k); }));
    track.addEventListener("scroll", mark, { passive: true });
    mark();
  }

  /* shipped games: the list unfolds and folds; without JS it is a plain <details> */
  document.querySelectorAll("details").forEach(d => {
    const fold = d.querySelector(".fold");
    let anim;
    d.querySelector("summary").addEventListener("click", e => {
      if (reduced || !fold.animate) return;
      e.preventDefault();
      const opening = !d.open || d.classList.contains("closing");
      const from = d.open ? fold.offsetHeight : 0;
      if (anim) anim.cancel();
      d.open = true;
      d.classList.toggle("closing", !opening);
      const full = fold.scrollHeight;
      anim = fold.animate({ height: [from + "px", (opening ? full : 0) + "px"] }, { duration: 420, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "forwards" });
      if (opening) [...fold.querySelectorAll("li, .src")].forEach((el, i) =>
        el.animate({ opacity: [0, 1], translate: ["0 14px", "0 0"] }, { duration: 380, delay: 60 + i * 70, easing: "ease-out", fill: "backwards" }));
      anim.onfinish = () => {
        if (!opening) { d.open = false; d.classList.remove("closing"); }
        anim.cancel(); anim = null;
      };
    });
  });

  /* videos play only while they are on screen and their slide is the current one */
  const vids = [...document.querySelectorAll("video[loop]")], seen = new Set();
  const sync = () => vids.forEach(v => {
    const live = seen.has(v) && !v.closest(".slide.off");
    if (!live) { v.pause(); if (!v.muted) sound(v, false); }
    else if (v.paused && (!reduced || !v.muted)) v.play().catch(() => {});
  });
  function sound(v, on) {
    const b = v.parentElement.querySelector(".snd");
    v.muted = !on;
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? b.dataset.off : b.dataset.on;
    if (on) v.play().catch(() => {});
  }
  document.querySelectorAll(".clip").forEach(c => c.addEventListener("click", () => {
    const v = c.querySelector("video");
    if (!c.closest(".slide.off")) sound(v, v.muted);
  }));
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen[e.isIntersecting ? "add" : "delete"](e.target));
    sync();
  }, { threshold: .15 });
  vids.forEach(v => io.observe(v));
  if (track) new MutationObserver(sync).observe(track, { subtree: true, attributeFilter: ["class"] });
})();
