// "How I ship": a scroll-driven deploy story.
// The scene is static SVG (no user data). Scrolling turns steps on; CSS animates them.
(function () {
  "use strict";

  const STEPS = [
    {
      title: "git push",
      text: "Every change starts in Git. At GEMIT I own the Git workflow and the path from a push to production.",
    },
    {
      title: "CI checks",
      text: "GitHub Actions runs lint, tests and typechecking on every push, before anything gets built.",
    },
    {
      title: "docker build",
      text: "The app is packaged into a Docker image, layer by layer: same image in staging and production.",
    },
    {
      title: "push to registry",
      text: "The image goes to Amazon ECR. GitHub OIDC handles the login, so no AWS keys are stored in CI.",
    },
    {
      title: "Kubernetes rollout",
      text: "In my Kubernetes projects, Helm and Argo CD roll the new pods across the nodes, replacing the old ones one by one.",
    },
    {
      title: "live & watched",
      text: "Health checks pass, Grafana dashboards light up, and alerts go to Slack. Then it's time for a donut 🍩",
    },
  ];

  // ---------- tiny SVG builders ----------
  const face = (cx, cy, s = 1, mood = "happy") => {
    const e = 5 * s, r = 2.6 * s;
    const mouth =
      mood === "happy"
        ? `<path class="mouth" d="M${cx - 5 * s} ${cy + 4 * s} q${5 * s} ${5 * s} ${10 * s} 0"/>`
        : `<path class="mouth" d="M${cx - 4 * s} ${cy + 6 * s} h${8 * s}"/>`;
    return `<g class="face">
      <circle class="eye" cx="${cx - e}" cy="${cy - 1 * s}" r="${r}"/>
      <circle class="eye" cx="${cx + e}" cy="${cy - 1 * s}" r="${r}"/>
      <circle class="blush" cx="${cx - 10 * s}" cy="${cy + 4 * s}" r="${3 * s}"/>
      <circle class="blush" cx="${cx + 10 * s}" cy="${cy + 4 * s}" r="${3 * s}"/>
      ${mouth}</g>`;
  };

  const cloud = (x, y, s, cls, withFace) => `
    <g class="${cls}" transform="translate(${x} ${y}) scale(${s})">
      <g class="cloud-body">
        <circle cx="30" cy="38" r="24"/><circle cx="62" cy="26" r="30"/><circle cx="96" cy="40" r="22"/>
        <rect x="24" y="38" width="80" height="26" rx="13"/>
      </g>
      ${withFace ? face(63, 42, 1.3) : ""}
    </g>`;

  const pod = (x, y, i, node) => `
    <g class="pod" style="--d:${node * 0.35 + i * 0.18}s" transform="translate(${x} ${y})">
      <g class="pod-in">
        <rect class="pod-old" width="58" height="58" rx="16"/>
        <rect class="pod-new" width="58" height="58" rx="16"/>
        ${face(29, 30, 1)}
        <text class="pod-ver v-old" x="29" y="80">v1.1</text>
        <text class="pod-ver v-new" x="29" y="80">v1.2</text>
      </g>
    </g>`;

  const node = (x, n) => `
    <g class="k-node" style="--d:${n * 0.25}s">
      <rect x="${x}" y="420" width="250" height="165" rx="18"/>
      <text class="node-label" x="${x + 18}" y="445">node-${n + 1}</text>
      ${[0, 1, 2].map((i) => pod(x + 22 + i * 72, 462, i, n)).join("")}
    </g>`;

  const station = (x, label, i) => `
    <g class="station" style="--d:${i * 0.35}s">
      <circle cx="${x}" cy="135" r="19"/>
      <path class="tick" d="M${x - 8} 135 l6 6 l11 -12"/>
      <text x="${x}" y="178">${label}</text>
    </g>`;

  const helm = (cx, cy, r) => {
    let spokes = "";
    for (let i = 0; i < 7; i++) {
      const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const x2 = cx + r * 1.55 * Math.cos(a), y2 = cy + r * 1.55 * Math.sin(a);
      spokes += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="5"/>`;
    }
    return `<g class="helm-wheel">${spokes}<circle cx="${cx}" cy="${cy}" r="${r}" class="rim"/><circle cx="${cx}" cy="${cy}" r="${r * 0.32}"/></g>`;
  };

  const SCENE = `
  <svg viewBox="0 0 1000 620" class="scene-svg" role="img" aria-label="Animated deploy: git push, CI checks, docker build, push to registry, Kubernetes rollout to pods on three nodes, and a live service">
    <!-- drifting background clouds -->
    ${cloud(-40, 250, 0.7, "bg-cloud c1", false)}
    ${cloud(420, 10, 0.5, "bg-cloud c2", false)}
    ${cloud(300, 330, 0.45, "bg-cloud c3", false)}

    <!-- connectors -->
    <path class="wire w0" d="M215 118 C 245 118, 248 135, 278 135"/>
    <path class="wire w1" d="M640 135 C 700 135, 745 160, 745 215"/>
    <path class="wire w2" d="M832 262 C 905 250, 925 200, 905 152"/>
    <path class="wire w3" d="M940 150 C 985 230, 985 330, 925 385"/>

    <!-- STEP 0: laptop -->
    <g class="st st0">
      <g transform="translate(40 60)">
        <rect class="screen" width="175" height="108" rx="12"/>
        <rect class="code c-a" x="16" y="18" width="70" height="8" rx="4"/>
        <rect class="code c-b" x="30" y="34" width="110" height="8" rx="4"/>
        <rect class="code c-c" x="30" y="50" width="84" height="8" rx="4"/>
        <rect class="code c-a" x="16" y="66" width="52" height="8" rx="4"/>
        <rect class="code c-d" x="30" y="82" width="96" height="8" rx="4"/>
        <path class="base" d="M-14 116 h203 l-12 15 h-179z"/>
        <g class="bubble">
          <rect x="96" y="-44" width="128" height="36" rx="18"/>
          <text x="160" y="-21">git push ✨</text>
        </g>
      </g>
      <circle class="commit-dot" r="7" cx="218" cy="118"/>
    </g>

    <!-- STEP 1: CI pipeline -->
    <g class="st st1">
      <text class="lbl" x="440" y="88">GitHub Actions</text>
      <line class="track" x1="278" y1="135" x2="640" y2="135"/>
      ${station(300, "lint", 0)}${station(400, "test", 1)}${station(500, "types", 2)}${station(600, "build", 3)}
    </g>

    <!-- STEP 2: docker build -->
    <g class="st st2">
      <g transform="translate(660 222)">
        <text class="lbl" x="85" y="-10">docker build</text>
        <rect class="box" width="170" height="104" rx="10"/>
        ${[20, 40, 60, 80, 100, 120, 140].map((x) => `<line class="rib" x1="${x + 5}" y1="8" x2="${x + 5}" y2="96"/>`).join("")}
        <rect class="layer l3" x="12" y="70" width="146" height="24" rx="7" style="--d:.15s"/>
        <rect class="layer l2" x="12" y="42" width="146" height="24" rx="7" style="--d:.45s"/>
        <rect class="layer l1" x="12" y="14" width="146" height="24" rx="7" style="--d:.75s"/>
        <g class="tagpill"><rect x="38" y="114" width="94" height="26" rx="13"/><text x="85" y="132">app:v1.2</text></g>
      </g>
    </g>

    <!-- STEP 3: registry -->
    <g class="st st3">
      ${cloud(800, 52, 1.05, "registry", true)}
      <text class="lbl" x="868" y="44">registry (ECR)</text>
      <g class="flybox"><rect x="715" y="250" width="60" height="40" rx="8"/><text x="745" y="275">v1.2</text></g>
    </g>

    <!-- STEP 4: kubernetes -->
    <g class="st st4">
      <rect class="cluster" x="50" y="385" width="900" height="225" rx="26"/>
      <text class="cluster-label" x="80" y="410">☸ k8s cluster · prod</text>
      ${node(80, 0)}${node(375, 1)}${node(670, 2)}
      <g class="helm-g" transform="translate(0 0)">${helm(430, 282, 26)}</g>
      <text class="lbl" x="430" y="345">helm upgrade</text>
    </g>

    <!-- STEP 5: live -->
    <g class="st st5">
      <g transform="translate(55 228)">
        <rect class="chart" width="250" height="118" rx="14"/>
        <text class="chart-t" x="16" y="24">grafana · requests/s</text>
        <polyline class="graph" points="16,96 50,84 80,90 110,66 140,72 170,48 200,54 234,30"/>
        <g class="healthy"><rect x="150" y="-18" width="112" height="30" rx="15"/><text x="206" y="2">✓ 200 OK</text></g>
      </g>
      <g class="rocket">
        <path class="r-body" d="M560 240c22 16 33 42 33 71l-12 26h-42l-12-26c0-29 11-55 33-71z"/>
        <circle class="r-win" cx="560" cy="290" r="11"/>
        <path class="r-fin" d="M527 310l-20 22 7 20 20-14zM593 310l20 22-7 20-20-14z"/>
        <path class="r-flame" d="M546 340c2 16 7 24 14 30 7-6 12-14 14-30z"/>
      </g>
      ${[[150, 60], [330, 40], [690, 40], [620, 190], [270, 200], [880, 300], [470, 210]]
        .map(([x, y], i) => `<path class="spark" style="--d:${0.4 + i * 0.12}s" d="M${x} ${y - 9}l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z"/>`)
        .join("")}
    </g>
  </svg>`;

  // ---------- mount ----------
  const root = document.getElementById("journey");
  if (!root) return;
  const scene = document.getElementById("scene");
  const list = document.getElementById("steps");
  scene.innerHTML = SCENE; // static markup defined above, no external data

  STEPS.forEach((s, i) => {
    const li = document.createElement("li");
    const num = document.createElement("span");
    num.className = "step-num";
    num.textContent = String(i + 1);
    const body = document.createElement("div");
    const h = document.createElement("h3");
    h.textContent = s.title;
    const p = document.createElement("p");
    p.textContent = s.text;
    body.append(h, p);
    li.append(num, body);
    list.append(li);
  });
  const items = list.querySelectorAll("li");
  const meter = document.getElementById("journeyMeter");

  let current = -1;
  function setStep(step) {
    if (step === current) return;
    current = step;
    for (let i = 0; i < STEPS.length; i++) {
      root.classList.toggle("on-" + i, i <= step);
      items[i].classList.toggle("active", i === step);
      items[i].classList.toggle("done", i < step);
    }
    meter.textContent = step >= STEPS.length - 1 ? "deployed ✓" : `step ${step + 1}/${STEPS.length} · ${STEPS[step].title}`;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    root.classList.add("static");
    setStep(STEPS.length - 1);
    return;
  }

  let ticking = false;
  function onScroll() {
    ticking = false;
    const r = root.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
    setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length * 1.02)));
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll);
  onScroll();
})();

// Page-wide "deploy progress" bar
(function () {
  "use strict";
  const bar = document.getElementById("deployBar");
  if (!bar) return;
  const fill = bar.querySelector(".db-fill");
  const label = bar.querySelector(".db-label");
  let ticking = false;
  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    fill.style.width = (p * 100).toFixed(1) + "%";
    label.textContent = p > 0.985 ? "deployed ✓" : `deploying… ${Math.round(p * 100)}%`;
    bar.classList.toggle("complete", p > 0.985);
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();
