/* Portfolio interactions. Plain JS, no build step. Slides also work by swipe without it. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* my games: one slide at a time, the neighbours are previews at the edges; swipe works too */
  const stage = document.querySelector(".stage");
  if (stage) {
    const slides = [...stage.querySelectorAll(".slide")], n = slides.length;
    const prev = stage.querySelector(".prev"), next = stage.querySelector(".next"), out = stage.querySelector(".count");
    let cur = 0;
    const fill = (b, s, img) => { b.querySelector("img").src = img; b.querySelector("b").textContent = s.dataset.name; b.setAttribute("aria-label", `${b.querySelector("i").textContent}: ${s.dataset.name}`); };
    const show = (i, dir) => {
      cur = (i + n) % n;
      slides.forEach((s, k) => s.classList.toggle("off", k !== cur));
      const l = slides[(cur - 1 + n) % n], r = slides[(cur + 1) % n];
      fill(prev, l, l.dataset.left); fill(next, r, r.dataset.right);
      out.textContent = `${cur + 1} / ${n}`;
      if (dir && !reduced) slides[cur].animate({ translate: [`${dir * 90}px 0`, "0 0"] }, { duration: 450, easing: "cubic-bezier(.2, .8, .2, 1)" });
    };
    prev.addEventListener("click", () => show(cur - 1, -1));
    next.addEventListener("click", () => show(cur + 1, 1));
    let x0, y0;
    stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) dx < 0 ? show(cur + 1, 1) : show(cur - 1, -1);
    }, { passive: true });
    stage.classList.add("js");
    show(0);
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
  if (stage) new MutationObserver(sync).observe(stage, { subtree: true, attributeFilter: ["class"] });
})();
