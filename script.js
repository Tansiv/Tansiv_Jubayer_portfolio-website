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
