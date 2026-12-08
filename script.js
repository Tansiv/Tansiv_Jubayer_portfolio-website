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
