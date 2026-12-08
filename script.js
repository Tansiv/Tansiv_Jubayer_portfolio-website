(() => {
  const EMAIL = "jtansiv@gmail.com";

  // Command palette (Ctrl/Cmd+K)
  const dlg = document.getElementById("palette");
  const q = document.getElementById("pq");
  const list = document.getElementById("pl");
  const items = [
    ...[...document.querySelectorAll("nav a")].map(a => ({ t: a.textContent, h: a.getAttribute("href") })),
    { t: "Download CV", h: "assets/Tansiv_Jubayer_CV.pdf" },
    { t: "GitHub", h: "https://github.com/Tansiv" },
    { t: "LinkedIn", h: "https://www.linkedin.com/in/tansiv-jubayer/" },
    { t: "Email me", h: "mailto:" + EMAIL },
  ];
  let shown = [], sel = 0;

  const render = () => {
    const term = q.value.trim().toLowerCase();
    shown = items.filter(i => i.t.toLowerCase().includes(term));
    sel = Math.min(sel, Math.max(shown.length - 1, 0));
    list.replaceChildren(...shown.map((i, n) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = i.h; a.textContent = i.t; a.setAttribute("role", "option");
      a.setAttribute("aria-selected", n === sel);
      a.addEventListener("click", () => dlg.close());
      li.append(a);
      return li;
    }));
  };
  const open = () => { q.value = ""; sel = 0; render(); dlg.showModal(); q.focus(); };

  document.getElementById("open-palette").addEventListener("click", open);
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : open(); }
  });
  q.addEventListener("input", () => { sel = 0; render(); });
  q.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
    else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); dlg.close(); location.href = shown[sel].h; }
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  // Contact form: no backend, so build a mailto link
  document.getElementById("mail-form").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const subject = `${v("f-topic")}: message from ${v("f-name")}`;
    const body = `${v("f-msg")}\n\n${v("f-name")}\n${v("f-email")}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

// Motion and depth layer
(() => {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bar = document.querySelector(".progress");
  const sync = () => { const d = document.documentElement; bar.style.transform = `scaleX(${d.scrollTop / ((d.scrollHeight - d.clientHeight) || 1)})`; };
  addEventListener("scroll", sync, { passive: true }); sync();
  document.querySelectorAll(".proj,.paper,.chart,.kit div").forEach(el => el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
  }));
  if (rm) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".sec h2,.proj,.paper,.kit div,.about>*,.contact>*").forEach((el, i) => {
    el.classList.add("rv"); el.style.setProperty("--d", (i % 4) * 80 + "ms"); io.observe(el);
  });
  document.querySelectorAll("[data-tilt]").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", e => { hero.style.setProperty("--px", e.clientX / innerWidth - .5); hero.style.setProperty("--py", e.clientY / innerHeight - .5); });
  document.querySelectorAll(".btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
})();

// Identity, smooth scroll, hero type, cursor
(() => {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const fab = document.querySelector(".fab"), root = document.documentElement;
  const onScroll = () => {
    fab.classList.toggle("show", scrollY > 600 && document.getElementById("contact").getBoundingClientRect().top > innerHeight * .6);
    root.style.setProperty("--sp", Math.min(scrollY / 700, 1));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (rm) return;

  // Split the headline into words for a staggered rise; text is unchanged
  const h1 = document.querySelector("h1");
  h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(" ");

  if (!fine) return;

  // Inertial wheel scrolling
  let cur = 0, tgt = 0, raf = 0;
  const max = () => root.scrollHeight - innerHeight;
  const tick = () => {
    cur += (tgt - cur) * .1;
    if (Math.abs(tgt - cur) < .5) { cur = tgt; raf = 0; }
    scrollTo({ top: cur, behavior: "instant" });
    if (raf) raf = requestAnimationFrame(tick);
  };
  addEventListener("wheel", e => {
    if (e.ctrlKey || e.target.closest("textarea,dialog,select")) return;
    e.preventDefault();
    if (!raf) { cur = tgt = scrollY; raf = requestAnimationFrame(tick); }
    tgt = Math.max(0, Math.min(tgt + e.deltaY * (e.deltaMode === 1 ? 32 : 1), max()));
  }, { passive: false });

  // Cursor ring that grows over links and buttons
  const c = document.createElement("div"); c.className = "cursor"; document.body.append(c);
  let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; c.classList.add("on"); c.classList.toggle("big", !!e.target.closest("a,button,summary,input,select,textarea")); });
  (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
})();

// Count-up highlights and publication filter
(() => {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, t0 = performance.now();
      const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    document.querySelectorAll("[data-count]").forEach(n => { n.textContent = "0"; io.observe(n); });
  }
  const chips = document.querySelectorAll(".chip");
  chips.forEach(c => c.addEventListener("click", () => {
    chips.forEach(x => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c); });
    document.querySelectorAll(".paper").forEach(p => { p.hidden = !!c.dataset.f && !p.querySelector(".v").textContent.includes(c.dataset.f); });
  }));
})();
