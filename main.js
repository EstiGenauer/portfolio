(function () {
  "use strict";
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const SVGNS = "http://www.w3.org/2000/svg";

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

  function svgEl(tag, attrs) {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  }

  /* ---------- Filled brand-ish icons (links) ---------- */
  const FILLED = {
    github:
      "M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.2 4.7 18.2 5 18.2 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z",
    email:
      "M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm.4 2L12 12.6 21.6 6H2.4zM22 7.7l-9.4 6.5a1 1 0 0 1-1.2 0L2 7.7V18h20V7.7z",
    cv: "M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12v2h8v-2H8zm0 4v2h8v-2H8z",
  };

  function icon(name) {
    const svg = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    svg.append(svgEl("path", { d: FILLED[name] }));
    return svg;
  }

  /* ---------- Line icons: DevOps doodles ---------- */
  // Each shape: ["p", d] path · ["c", cx, cy, r] circle · ["r", x, y, w, h, rx] rect
  // A shape may carry a class as its last item, e.g. ["p", d, "flame"].
  function helmShapes() {
    const shapes = [["c", 12, 12, 6.3], ["c", 12, 12, 1.9]];
    for (let i = 0; i < 7; i++) {
      const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const x = (r) => (12 + r * Math.cos(a)).toFixed(2);
      const y = (r) => (12 + r * Math.sin(a)).toFixed(2);
      shapes.push(["p", `M${x(1.9)} ${y(1.9)}L${x(10.3)} ${y(10.3)}`]);
      shapes.push(["c", x(10.3), y(10.3), 0.9]);
    }
    return shapes;
  }

  const LINE = {
    helm: helmShapes(),
    rocket: [
      ["p", "M12 2.5c3.2 2.3 4.8 6 4.8 10.2L15 16.5H9l-1.8-3.8C7.2 8.5 8.8 4.8 12 2.5z"],
      ["c", 12, 9.4, 1.7],
      ["p", "M7.4 12.4 4.6 15.4l1 3.1 3.1-2"],
      ["p", "M16.6 12.4l2.8 3-1 3.1-3.1-2"],
      ["p", "M10.2 18.6c.2 1.5.9 2.5 1.8 3.2.9-.7 1.6-1.7 1.8-3.2", "flame"],
    ],
    cloud: [["p", "M7 18.5h10a4.2 4.2 0 0 0 .6-8.35A6.1 6.1 0 0 0 6.1 9.7 4.4 4.4 0 0 0 7 18.5z"]],
    box: [
      ["p", "M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"],
      ["p", "M3.5 7.5 12 12.2l8.5-4.7"],
      ["p", "M12 12.2v9"],
    ],
    shield: [
      ["p", "M12 2.8 19.5 5.6v5.6c0 4.7-3.2 8.6-7.5 10-4.3-1.4-7.5-5.3-7.5-10V5.6z"],
      ["p", "M8.8 12l2.2 2.2 4.2-4.4"],
    ],
    pulse: [["p", "M2.5 12h4l2.5-6.5 4.5 13 2.6-6.5h5.4"]],
    terminal: [
      ["r", 3, 4.5, 18, 15, 2.5],
      ["p", "M7 9.5l3 2.5-3 2.5"],
      ["p", "M12.5 15h4.5"],
    ],
    sparkle: [
      ["p", "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8z"],
      ["p", "M19 2.5v4M17 4.5h4"],
    ],
    git: [
      ["c", 6, 5.5, 2.2],
      ["c", 6, 18.5, 2.2],
      ["c", 18, 8, 2.2],
      ["p", "M6 7.7v8.6"],
      ["p", "M18 10.2c0 4.3-6.5 3.6-10.6 6.9"],
    ],
    check: [["c", 12, 12, 9], ["p", "M8 12.4l2.8 2.8L16.2 9.8"]],
    layers: [
      ["p", "M12 3 21 7.5 12 12 3 7.5z"],
      ["p", "M3 12l9 4.5 9-4.5"],
      ["p", "M3 16.5 12 21l9-4.5"],
    ],
    planet: [
      ["c", 12, 12, 5.2],
      ["p", "M5.2 15.8C2.6 18 3 19.6 6.4 19c3.6-.6 9-3.9 11.8-6.9 2.6-2.8 2.1-4.3-1.3-3.6"],
    ],
    star: [["p", "M12 4l1.6 6.4L20 12l-6.4 1.6L12 20l-1.6-6.4L4 12l6.4-1.6z"]],
    satellite: [
      ["r", 9.5, 9.5, 5, 5, 1],
      ["p", "M9.5 12H3.5M14.5 12h6"],
      ["r", 2, 9.8, 3, 4.4, 0.6],
      ["r", 19, 9.8, 3, 4.4, 0.6],
      ["p", "M12 9.5V6.5M10.5 5h3"],
    ],
  };

  function lineIcon(name, cls) {
    const svg = svgEl("svg", { viewBox: "0 0 24 24", class: "li" + (cls ? " " + cls : ""), "aria-hidden": "true" });
    for (const s of LINE[name] || []) {
      const [type, ...rest] = s;
      let node;
      if (type === "p") node = svgEl("path", { d: rest[0] });
      else if (type === "c") node = svgEl("circle", { cx: rest[0], cy: rest[1], r: rest[2] });
      else node = svgEl("rect", { x: rest[0], y: rest[1], width: rest[2], height: rest[3], rx: rest[4] });
      const extra = type === "p" ? rest[1] : type === "c" ? rest[3] : rest[5];
      if (typeof extra === "string") node.setAttribute("class", extra);
      svg.append(node);
    }
    return svg;
  }

  // Any element with data-icon gets that icon.
  document.querySelectorAll("[data-icon]").forEach((n) => n.append(lineIcon(n.dataset.icon)));

  function socialLinks(withLabels) {
    const L = S.links;
    const items = [
      L.github && { k: "github", label: "GitHub", href: L.github },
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

  /* ---------- HERO ---------- */
  $("name").textContent = S.name;
  $("role").textContent = S.role;
  $("tagline").textContent = S.tagline;
  $("status").textContent = S.status;
  $("heroSocials").append(...socialLinks(false));
  $("stats").append(
    ...S.stats.map((s) => el("li", {}, el("strong", { text: s.value }), el("span", { text: s.label })))
  );

  // Floating doodles in the hero background
  const deco = [
    ["helm", "d-helm"],
    ["box", "d-box1"],
    ["box", "d-box2"],
    ["cloud", "d-cloud"],
    ["planet", "d-planet"],
    ["satellite", "d-sat"],
    ["star", "d-star1"],
    ["star", "d-star2"],
    ["star", "d-star3"],
  ];
  $("heroDeco").append(
    ...deco.map(([n, c]) => lineIcon(n, "deco " + c)),
    el("div", { class: "flyer" }, lineIcon("rocket", "fly-rocket"), el("span", { class: "trail" }))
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
    { t: "DevOps Engineer · successfully rolled out 🚀", c: "out" },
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

  /* ---------- CI/CD PIPELINE BAND ---------- */
  const stages = [
    ["git", "commit"],
    ["box", "build"],
    ["check", "test"],
    ["shield", "scan"],
    ["helm", "deploy"],
    ["rocket", "live"],
  ];
  const pipe = $("pipeline");
  stages.forEach(([ic, label], i) => {
    if (i > 0) pipe.append(el("li", { class: "pipe-link", style: `--i:${i}` }, el("span")));
    pipe.append(el("li", { class: "stage", style: `--i:${i}` }, el("span", { class: "stage-ico" }, lineIcon(ic)), el("span", { class: "stage-label", text: label })));
  });

  /* ---------- ABOUT ---------- */
  $("aboutText").append(...S.about.map((p) => el("p", { text: p })));
  $("quote").textContent = S.philosophy;

  /* ---------- PROJECTS ---------- */
  $("projectList").append(
    ...S.projects.map((p) =>
      el(
        "article",
        { class: "project reveal accent-" + p.accent },
        el("span", { class: "project-ico" }, lineIcon(p.icon)),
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
    el("span", { class: "building-ico" }, lineIcon("rocket")),
    el("span", { class: "kind", text: "Currently building · pre-launch" }),
    el("h3", { text: B.title }),
    el("p", { text: B.summary }),
    el("div", { class: "tags" }, ...B.stack.map((t) => el("span", { class: "tag", text: t }))),
    el("p", { class: "build-status" }, el("span", { class: "pulse amber" }), B.status)
  );

  const O = S.origin;
  $("origin").append(
    el("span", { class: "origin-ico" }, lineIcon("planet")),
    el(
      "div",
      {},
      el("span", { class: "kind", text: O.kind }),
      el("h3", { text: O.title }),
      el("p", { text: O.summary }),
      el("div", { class: "tags" }, ...O.stack.map((t) => el("span", { class: "tag", text: t }))),
      el("div", { class: "project-links" }, el("a", { href: O.link, target: "_blank", rel: "noopener", class: "chip-link" }, icon("github"), el("span", { text: "GitHub" })))
    )
  );

  /* ---------- SKILLS ---------- */
  $("skillList").append(
    ...S.skills.map((g) =>
      el(
        "div",
        { class: "skill-group reveal" },
        el("h3", {}, el("span", { class: "sg-ico" }, lineIcon(g.icon)), g.group),
        el("div", { class: "tags" }, ...g.items.map((t) => el("span", { class: "tag", text: t })))
      )
    )
  );
  $("learning").append(
    el("h3", {}, el("span", { class: "sg-ico" }, lineIcon("satellite")), "Currently learning"),
    el("div", { class: "tags" }, ...S.learning.map((t) => el("span", { class: "tag tag-learning", text: t })))
  );

  /* ---------- EXPERIENCE ---------- */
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

  /* ---------- CONTACT ---------- */
  $("contactLinks").append(...socialLinks(true));
  $("year").textContent = new Date().getFullYear();

  /* ---------- Behaviour ---------- */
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

  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Contact rocket launches when the box comes into view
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
