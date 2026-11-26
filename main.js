(function () {
  "use strict";
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  // Build elements safely (no innerHTML with data).
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      node.append(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return node;
  }

  const ICONS = {
    github:
      "M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.2 4.7 18.2 5 18.2 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z",
    linkedin:
      "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
    email:
      "M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm.4 2L12 12.6 21.6 6H2.4zM22 7.7l-9.4 6.5a1 1 0 0 1-1.2 0L2 7.7V18h20V7.7z",
    cv: "M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12v2h8v-2H8zm0 4v2h8v-2H8z",
  };

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", ICONS[name]);
    svg.append(p);
    return svg;
  }

  function socialLinks(withLabels) {
    const L = S.links;
    const items = [
      L.github && { k: "github", label: "GitHub", href: L.github },
      L.linkedin && { k: "linkedin", label: "LinkedIn", href: L.linkedin },
      L.email && { k: "email", label: L.email, href: "mailto:" + L.email },
      L.cv && { k: "cv", label: "CV", href: L.cv },
    ].filter(Boolean);
    return items.map((i) =>
      el(
        "a",
        {
          class: withLabels ? "chip-link" : "icon-link",
          href: i.href,
          "aria-label": i.label,
          ...(i.href.startsWith("http") || i.k === "cv" ? { target: "_blank", rel: "noopener" } : {}),
        },
        icon(i.k),
        withLabels ? el("span", { text: i.label }) : null
      )
    );
  }

  // HERO
  $("name").textContent = S.name;
  $("role").textContent = S.role;
  $("tagline").textContent = S.tagline;
  $("status").textContent = S.status;
  $("heroSocials").append(...socialLinks(false));
  $("stats").append(
    ...S.stats.map((s) => el("li", {}, el("strong", { text: s.value }), el("span", { text: s.label })))
  );

  // Terminal typing effect
  const termLines = [
    { t: "$ whoami", c: "cmd" },
    { t: S.name.toLowerCase().replace(" ", "-") + " · " + S.role, c: "out" },
    { t: "$ kubectl get skills -n esther", c: "cmd" },
    { t: "NAME          STATUS    AGE", c: "head" },
    { t: "terraform     Running   prod", c: "ok" },
    { t: "aws           Running   prod", c: "ok" },
    { t: "github-ci     Running   prod", c: "ok" },
    { t: "kubernetes    Running   prod", c: "ok" },
    { t: "k8sgpt        Learning  new", c: "warn" },
    { t: "$ kubectl rollout status esther", c: "cmd" },
    { t: "DevOps Engineer · successfully rolled out ✓", c: "out" },
  ];
  const term = $("term");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    termLines.forEach((l) => term.append(el("span", { class: l.c, text: l.t + "\n" })));
  } else {
    let i = 0;
    const tick = () => {
      if (i >= termLines.length) {
        term.append(el("span", { class: "cursor", text: "▋" }));
        return;
      }
      const l = termLines[i++];
      term.append(el("span", { class: l.c, text: l.t + "\n" }));
      setTimeout(tick, l.c === "cmd" ? 520 : 170);
    };
    setTimeout(tick, 400);
  }

  // ABOUT
  $("aboutText").append(...S.about.map((p) => el("p", { text: p })));

  // PROJECTS
  $("projectList").append(
    ...S.projects.map((p) =>
      el(
        "article",
        { class: "project reveal accent-" + p.accent },
        el("div", { class: "project-head" }, el("span", { class: "kind", text: p.kind }), el("h3", { text: p.title })),
        el("p", { class: "summary", text: p.summary }),
        el("ul", { class: "facts" }, ...p.facts.map((f) => el("li", { text: f }))),
        el("div", { class: "tags" }, ...p.stack.map((t) => el("span", { class: "tag", text: t }))),
        el(
          "div",
          { class: "project-links" },
          ...p.links.map((l) =>
            el("a", { href: l.url, target: "_blank", rel: "noopener", class: "chip-link" }, icon("github"), el("span", { text: l.label }))
          ),
          p.note ? el("span", { class: "note", text: "🔒 " + p.note }) : null
        )
      )
    )
  );

  const B = S.building;
  $("building").append(
    el("span", { class: "kind", text: "Currently building" }),
    el("h3", { text: B.title }),
    el("p", { text: B.summary }),
    el("div", { class: "tags" }, ...B.stack.map((t) => el("span", { class: "tag", text: t }))),
    el("p", { class: "build-status" }, el("span", { class: "pulse amber" }), B.status)
  );

  // SKILLS
  $("skillList").append(
    ...S.skills.map((g) =>
      el(
        "div",
        { class: "skill-group reveal" },
        el("h3", { text: g.group }),
        el("div", { class: "tags" }, ...g.items.map((t) => el("span", { class: "tag", text: t })))
      )
    )
  );

  // EXPERIENCE
  $("timeline").append(
    ...S.experience.map((x) =>
      el(
        "li",
        { class: "reveal" },
        el(
          "div",
          { class: "tl-head" },
          el("div", {}, el("h3", { text: x.role }), el("p", { class: "org", text: x.org })),
          el("span", { class: "period", text: x.period })
        ),
        el("ul", {}, ...x.points.map((pt) => el("li", { text: pt })))
      )
    )
  );
  $("education").append(
    ...S.education.map((e) =>
      el("li", {}, el("strong", { text: e.title }), el("span", { text: e.org }), el("em", { text: e.period }))
    )
  );
  $("certs").append(...S.certifications.map((c) => el("li", { text: c })));

  // CONTACT
  $("contactLinks").append(...socialLinks(true));
  $("year").textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = $("navToggle");
  const links = $("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Nav shadow on scroll
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((n) => n.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((n) => io.observe(n));
  }
})();
