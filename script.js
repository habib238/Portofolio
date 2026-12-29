// ============================
// DATA (Anonymized Mockups)
// ============================
const simulationModes = {
  baseline: {
    accuracy: "75.0%",
    delta: "Baseline",
    deltaNeutral: true,
    badge: "Historical Avg",
    wape: "22.6%",
    bias: "+5.8%",
    service: "93.1%",
    insight:
      "Manual spreadsheet baseline relying mostly on moving averages; slower to react to promo spikes and seasonality.",
    points: [
      [8, 86],
      [66, 80],
      [124, 70],
      [182, 68],
      [240, 58],
      [298, 50],
      [352, 46]
    ]
  },
  ml: {
    accuracy: "78.4%",
    delta: "+3.4 pp",
    deltaNeutral: false,
    badge: "ML Pipeline",
    wape: "16.8%",
    bias: "+2.6%",
    service: "95.8%",
    insight:
      "Python ML forecasting capturing promotional calendars and seasonality signals across FMCG non-food SKUs.",
    points: [
      [8, 84],
      [66, 76],
      [124, 72],
      [182, 58],
      [240, 50],
      [298, 39],
      [352, 32]
    ]
  },
  ai: {
    accuracy: "80.0%",
    delta: "+5.0 pp",
    deltaNeutral: false,
    badge: "Multi-Model",
    wape: "14.2%",
    bias: "+1.4%",
    service: "97.5%",
    insight:
      "Combines multi-model ML forecasts, promotional calendars, and SAP S/4HANA stock coverage for faster S&OP alignment.",
    points: [
      [8, 81],
      [66, 72],
      [124, 74],
      [182, 54],
      [240, 45],
      [298, 34],
      [352, 26]
    ]
  }
};

const projects = [
  {
    id: "ai-demand-app",
    category: "ai",
    categoryLabel: "AI & Web Apps",
    company: "Aryanoble Group",
    title: "AI-Assisted Multi-Model Demand Planning App",
    summary:
      "Custom web app blending multi-model forecasts with AI-assisted planning workflows to accelerate S&OP reviews.",
    impact: "Faster S&OP Decisions",
    kpis: [
      { label: "Scope", value: "80–100 SKUs" },
      { label: "Channels", value: "E-Com, Omni, Reseller" },
      { label: "Integration", value: "SAP S/4HANA" }
    ],
    tools: ["Python", "AI Agents", "Custom Web App", "SAP S/4HANA", "S&OP"],
    challenge:
      "Managing 80–100 Skincare & Personal Care SKUs across multiple channels required comparing forecast scenarios rapidly without getting bogged down in disconnected spreadsheets.",
    approach:
      "Architected and built a custom multi-model demand planning web application aligned with SAP S/4HANA workflows, pairing statistical/ML outputs with AI-assisted commentary and promo scenario adjustments.",
    result:
      "Streamlined monthly demand review prep, boosted executive visibility, and helped commercial and supply chain teams converge on consensus plans faster.",
    mockupType: "flow",
    mockupNodes: ["SAP Data", "Multi-Model AI", "S&OP View"]
  },
  {
    id: "sap-dashboard-webapp",
    category: "ai",
    categoryLabel: "AI & Web Apps",
    company: "Aryanoble Group",
    title: "Custom Digital Dashboard & DRP Reporting App",
    summary:
      "Centralized reporting web app tracking stock health, DRP replenishment, and inbound factory POs across 16 nodes.",
    impact: "16-Node Visibility",
    kpis: [
      { label: "Network", value: "1 FDC • 3 Stores • 12 WH" },
      { label: "Focus", value: "Stock & PO Health" },
      { label: "System", value: "SAP S/4HANA" }
    ],
    tools: ["Web App", "SAP S/4HANA", "DRP", "Inventory Coverage"],
    challenge:
      "Replenishing a central FDC, 3 offline stores, and 12 enabler warehouses meant stockout risks and PO updates lived across separate trackers.",
    approach:
      "Built a clean, interactive web dashboard unifying DRP requirements, coverage days, inbound factory supply, and exception alerts into a single source of truth.",
    result:
      "Enabled proactive replenishment actions, reduced manual reporting friction, and improved cross-functional alignment.",
    mockupType: "bars",
    bars: [42, 56, 50, 74, 68, 86, 94]
  },
  {
    id: "ml-forecasting-bkp",
    category: "ml",
    categoryLabel: "Forecasting & ML",
    company: "Bina Karya Prima Group",
    title: "Machine Learning Demand Forecasting",
    summary:
      "End-to-end ML forecasting project across FMCG non-food SKUs that raised forecast accuracy from 75% to 80%.",
    impact: "75% → 80% Accuracy",
    kpis: [
      { label: "Accuracy Lift", value: "+5.0 pp" },
      { label: "Portfolio", value: "200+ Non-Food SKUs" },
      { label: "Metrics", value: "MAPE / WAPE / Bias" }
    ],
    tools: ["Python", "Machine Learning", "ABC Analysis", "Oracle OM"],
    challenge:
      "Volatile promotions and seasonal demand swings across 200+ FMCG non-food SKUs created forecast bias and uneven warehouse stock coverage.",
    approach:
      "Combined historical sales, promo calendars, seasonality features, and commercial inputs into an ML pipeline monitored monthly with MAPE, WAPE, and Forecast Bias.",
    result:
      "Improved forecast accuracy from 75% to 80% (+5 pp), supporting healthier replenishment and sharper S&OP decision-making.",
    mockupType: "bars",
    bars: [50, 54, 60, 66, 72, 78, 84]
  },
  {
    id: "cubiqu-logistics",
    category: "ops",
    categoryLabel: "Operations & BI",
    company: "Bina Karya Prima Group",
    title: "CubiQu Logistics Optimization",
    summary:
      "Distribution load-efficiency study and strategic roadmap presented directly to General Managers.",
    impact: "GM-Level Proposal",
    kpis: [
      { label: "Audience", value: "General Managers" },
      { label: "Focus", value: "Cube Utilization" },
      { label: "Role", value: "MT Supply Chain" }
    ],
    tools: ["Supply Chain Analytics", "Distribution", "Excel Modeling", "Strategy"],
    challenge:
      "Cross-warehouse distribution required stronger load efficiency and route alignment to control logistics costs without hurting service levels.",
    approach:
      "Analyzed shipment volume profiles, truck cube utilization, and replenishment frequency across distribution lanes during cross-functional MT rotations.",
    result:
      "Delivered a structured optimization roadmap with clear operational trade-offs directly to General Managers.",
    mockupType: "flow",
    mockupNodes: ["Order Data", "Cube Analysis", "GM Roadmap"]
  },
  {
    id: "pertamina-bi-prophet",
    category: "ml",
    categoryLabel: "Forecasting & ML",
    company: "PT Pertamina (Persero)",
    title: "Power BI Suite & Prophet Recruitment Forecast",
    summary:
      "Automated recurring HR reporting in Power BI and built a time-series model for recruitment demand planning.",
    impact: "30% Time Saved",
    kpis: [
      { label: "Efficiency", value: "30% Less Manual Work" },
      { label: "Model", value: "Facebook Prophet" },
      { label: "BI Platform", value: "Power BI" }
    ],
    tools: ["Power BI", "Facebook Prophet", "Python", "Time-Series"],
    challenge:
      "Recurring workforce reporting relied on manual spreadsheets, and recruitment planning lacked forward-looking statistical visibility.",
    approach:
      "Designed an automated Power BI KPI dashboard and implemented a Facebook Prophet forecasting model to project recruitment demand over time.",
    result:
      "Cut manual reporting time by 30% and equipped stakeholders with a repeatable, data-driven planning baseline.",
    mockupType: "bars",
    bars: [90, 82, 74, 64, 56, 48, 40]
  }
];

const skillDomains = [
  {
    id: "planning",
    title: "Planning & Supply Chain",
    badge: "Core",
    desc: "End-to-end orchestration from statistical baseline to executive S&OP consensus.",
    skills: [
      { name: "Demand Planning", context: "Managed 80–200+ SKUs across FMCG & Skincare at Aryanoble & BKP." },
      { name: "Supply Planning", context: "Balanced PO timing, factory inbound supply, and healthy stock coverage." },
      { name: "S&OP", context: "Led monthly Demand Review, Supply Review, and S&OP stakeholder alignment." },
      { name: "DRP", context: "Executed replenishment across 1 FDC, 3 offline stores, and 12 enabler warehouses." },
      { name: "Inventory Management", context: "Monitored slow-moving, overstock, stockout risk, and coverage days." },
      { name: "Rolling Forecasts", context: "Built rolling 3-month demand forecasts blending data & commercial inputs." },
      { name: "PO Management", context: "Coordinated purchase orders and inbound schedules for FDC replenishment." },
      { name: "ABC Analysis", context: "Segmented SKUs to focus forecasting accuracy effort where revenue matters most." },
      { name: "MAPE / WAPE / Bias", context: "Tracked forecast KPIs monthly and performed root-cause deviation analysis." }
    ]
  },
  {
    id: "erp",
    title: "ERP & Systems",
    badge: "Enterprise",
    desc: "Hands-on execution across enterprise planning, order management, and workflow automation.",
    skills: [
      { name: "SAP S/4HANA", context: "Integrated planning workflows and custom web app reporting at Aryanoble Group." },
      { name: "Oracle Order Management", context: "Tracked sales realization and demand patterns at Bina Karya Prima Group." },
      { name: "Power Query", context: "Automated data cleansing and repeatable ETL steps for weekly/monthly packs." },
      { name: "Excel Modeling", context: "Built scenario-ready planning trackers, S&OP decks, and exception views." },
      { name: "Process Automation", context: "Replaced manual recurring reports with automated BI and web workflows." }
    ]
  },
  {
    id: "data",
    title: "Data, BI & AI",
    badge: "Differentiator",
    desc: "Building automated dashboards, ML forecasting pipelines, and custom internal web apps.",
    skills: [
      { name: "Python", context: "Developed ML forecasting pipelines, Prophet models, and automated analytics." },
      { name: "SQL", context: "Queried structured sales, inventory, and operational datasets for root-cause analysis." },
      { name: "Power BI", context: "Delivered executive dashboards — including 30% faster reporting at Pertamina." },
      { name: "Looker", context: "Explored multi-channel BI visualizations for commercial and supply chain visibility." },
      { name: "ML Forecasting", context: "Lifted FMCG forecast accuracy from 75% to 80% (+5 pp)." },
      { name: "Prophet", context: "Built time-series recruitment demand forecasts during Pertamina internship." },
      { name: "AI Agents", context: "Applied AI-assisted workflows to accelerate planning insights and reporting." },
      { name: "Custom Web Apps", context: "Built digital planning & dashboard apps tailored to real S&OP processes." }
    ]
  }
];

// ============================
// ELEMENTS
// ============================
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");
const toastEl = document.getElementById("toast");

const projectsGrid = document.getElementById("projectsGrid");
const projectCount = document.getElementById("projectCount");
const filterChips = document.querySelectorAll(".filter-chip");

const caseModal = document.getElementById("caseModal");
const modalKicker = document.getElementById("modalKicker");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const modalCounter = document.getElementById("modalCounter");

let currentFilter = "all";
let currentVisibleProjects = [...projects];
let currentModalIndex = 0;
let toastTimer;

// ============================
// TOAST NOTIFICATION
// ============================
function showToast(message) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// ============================
// COPY TO CLIPBOARD
// ============================
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(`${label} copied to clipboard`);
  }
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyText(btn.dataset.copy, btn.dataset.copyLabel || "Text");
  });
});

document.getElementById("resumeNoticeBtn").addEventListener("click", () => {
  showToast("Placeholder button — link your latest PDF CV here");
});

// ============================
// SCROLL PROGRESS & STICKY SHADOW
// ============================
function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;
  siteHeader.classList.toggle("scrolled", scrollTop > 12);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// ============================
// SCROLLSPY NAV
// ============================
const navSections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("[data-nav]");

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === id);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
);

navSections.forEach((sec) => spyObserver.observe(sec));

// ============================
// MOBILE SLIDE-OVER DRAWER
// ============================
function openDrawer() {
  drawerBackdrop.hidden = false;
  mobileDrawer.hidden = false;
  mobileMenuBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  drawerBackdrop.hidden = true;
  mobileDrawer.hidden = true;
  mobileMenuBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

mobileMenuBtn.addEventListener("click", openDrawer);
drawerCloseBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

// ============================
// INTERACTIVE FORECAST SIMULATOR
// ============================
const modeBtns = document.querySelectorAll(".mode-btn");
const simAccuracy = document.getElementById("simAccuracy");
const simDelta = document.getElementById("simDelta");
const simBadge = document.getElementById("simBadge");
const simWape = document.getElementById("simWape");
const simBias = document.getElementById("simBias");
const simService = document.getElementById("simService");
const simInsight = document.getElementById("simInsight");
const simForecastLine = document.getElementById("simForecastLine");
const simAreaPath = document.getElementById("simAreaPath");
const simDots = document.getElementById("simDots");

function renderSimulation(modeKey) {
  const mode = simulationModes[modeKey];
  if (!mode) return;

  simAccuracy.textContent = mode.accuracy;
  simDelta.textContent = mode.delta;
  simDelta.classList.toggle("neutral", mode.deltaNeutral);
  simBadge.textContent = mode.badge;
  simWape.textContent = mode.wape;
  simBias.textContent = mode.bias;
  simService.textContent = mode.service;
  simInsight.textContent = mode.insight;

  const lineD = mode.points
    .map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
  const lastX = mode.points[mode.points.length - 1][0];
  const firstX = mode.points[0][0];
  const areaD = `${lineD} L${lastX} 96 L${firstX} 96 Z`;

  simForecastLine.setAttribute("d", lineD);
  simAreaPath.setAttribute("d", areaD);

  simDots.innerHTML = mode.points
    .map(([x, y], idx) => {
      const isLast = idx === mode.points.length - 1;
      return `<circle cx="${x}" cy="${y}" r="${isLast ? 4.5 : 3}" fill="${isLast ? "#2563EB" : "#FFFFFF"}" stroke="${isLast ? "#FFFFFF" : "#2563EB"}" stroke-width="2" />`;
    })
    .join("");
}

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderSimulation(btn.dataset.mode);
  });
});

renderSimulation("ai");

// ============================
// SCROLL REVEAL & COUNT-UP KPIs
// ============================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";

      if (prefersReducedMotion || !target) {
        el.textContent = `${prefix}${target}${suffix}`;
        observer.unobserve(el);
        return;
      }

      const duration = 900;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${prefix}${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

// ============================
// CASE STUDIES & MODAL / BOTTOM SHEET
// ============================
function renderThumb(project) {
  if (project.mockupType === "flow") {
    return `
      <div class="thumb-flow">
        ${project.mockupNodes
          .map(
            (node, idx) =>
              `<div class="flow-node">${node}</div>${
                idx < project.mockupNodes.length - 1 ? '<span class="flow-arrow">&rarr;</span>' : ""
              }`
          )
          .join("")}
      </div>
    `;
  }

  return `
    <div class="thumb-bars">
      ${project.bars
        .map((height, idx) => {
          const cls =
            idx === project.bars.length - 1 ? "accent" : idx === project.bars.length - 2 ? "dark" : "";
          return `<div class="thumb-bar ${cls}" style="height: ${height}%"></div>`;
        })
        .join("")}
    </div>
  `;
}

function renderProjects(filter = "all") {
  currentFilter = filter;
  currentVisibleProjects =
    filter === "all" ? [...projects] : projects.filter((p) => p.category === filter);

  projectCount.textContent = `Showing ${currentVisibleProjects.length} ${
    currentVisibleProjects.length === 1 ? "project" : "projects"
  }`;

  projectsGrid.innerHTML = currentVisibleProjects
    .map(
      (project, index) => `
      <article class="project-card" data-index="${index}" tabindex="0" role="button" aria-label="Open case study: ${project.title}">
        <div class="project-thumb">
          <div class="thumb-top">
            <div class="thumb-dots"><span></span><span></span><span></span></div>
            <span class="thumb-cat">${project.categoryLabel}</span>
          </div>
          ${renderThumb(project)}
        </div>
        <div class="project-body">
          <div class="project-company">${project.company}</div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-footer">
            <span class="impact-pill">${project.impact}</span>
            <span class="read-more">View details &rarr;</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openModal(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderModalContent(index) {
  const project = currentVisibleProjects[index];
  if (!project) return;

  modalKicker.textContent = `${project.company} • ${project.categoryLabel}`;
  modalCounter.textContent = `${index + 1} / ${currentVisibleProjects.length}`;
  modalPrev.disabled = currentVisibleProjects.length <= 1;
  modalNext.disabled = currentVisibleProjects.length <= 1;

  modalBody.innerHTML = `
    <h2 class="modal-title" id="modalTitle">${project.title}</h2>
    <div class="chip-group" style="margin-bottom: 6px;">
      ${project.tools.map((t) => `<span class="skill-chip">${t}</span>`).join("")}
    </div>

    <div class="modal-kpi-row">
      ${project.kpis
        .map(
          (kpi) => `
          <div class="modal-kpi">
            <span>${kpi.label}</span>
            <strong>${kpi.value}</strong>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="star-block">
      <h4>Challenge</h4>
      <p>${project.challenge}</p>
    </div>

    <div class="star-block">
      <h4>Approach</h4>
      <p>${project.approach}</p>
    </div>

    <div class="star-block">
      <h4>Business Impact</h4>
      <p>${project.result}</p>
    </div>

    <div class="modal-note">
      Placeholder mockup preview — swap in anonymized UI screenshots, architecture diagrams, or live links whenever you're ready.
    </div>
  `;
}

function openModal(index) {
  currentModalIndex = index;
  renderModalContent(index);
  caseModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  caseModal.hidden = true;
  document.body.style.overflow = "";
}

modalPrev.addEventListener("click", () => {
  currentModalIndex =
    (currentModalIndex - 1 + currentVisibleProjects.length) % currentVisibleProjects.length;
  renderModalContent(currentModalIndex);
});

modalNext.addEventListener("click", () => {
  currentModalIndex = (currentModalIndex + 1) % currentVisibleProjects.length;
  renderModalContent(currentModalIndex);
});

modalClose.addEventListener("click", closeModal);
caseModal.addEventListener("click", (e) => {
  if (e.target === caseModal) closeModal();
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    });
    chip.classList.add("active");
    chip.setAttribute("aria-selected", "true");
    renderProjects(chip.dataset.filter);
  });
});

renderProjects("all");

// ============================
// EXPERIENCE ACCORDION
// ============================
const expCards = document.querySelectorAll(".exp-card");
const toggleAllExpBtn = document.getElementById("toggleAllExpBtn");

function updateToggleAllLabel() {
  const anyClosed = Array.from(expCards).some((c) => !c.classList.contains("is-open"));
  toggleAllExpBtn.textContent = anyClosed ? "Expand All" : "Collapse All";
}

expCards.forEach((card) => {
  const trigger = card.querySelector(".exp-trigger");
  trigger.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    updateToggleAllLabel();
  });
});

toggleAllExpBtn.addEventListener("click", () => {
  const anyClosed = Array.from(expCards).some((c) => !c.classList.contains("is-open"));
  expCards.forEach((card) => {
    card.classList.toggle("is-open", anyClosed);
    card.querySelector(".exp-trigger").setAttribute("aria-expanded", String(anyClosed));
  });
  updateToggleAllLabel();
});

updateToggleAllLabel();

// ============================
// INTERACTIVE SKILLS EXPLORER
// ============================
const skillsGrid = document.getElementById("skillsGrid");
const skillTabs = document.querySelectorAll(".skill-tab");

function renderSkills(cat = "all") {
  const visibleDomains =
    cat === "all" ? skillDomains : skillDomains.filter((d) => d.id === cat);

  skillsGrid.innerHTML = visibleDomains
    .map(
      (domain) => `
      <div class="skill-card" data-domain="${domain.id}">
        <div class="skill-card-head">
          <h3>${domain.title}</h3>
          <span class="tag tag-accent">${domain.badge}</span>
        </div>
        <p class="skill-desc">${domain.desc}</p>
        <div class="chip-group">
          ${domain.skills
            .map(
              (s, i) =>
                `<button type="button" class="skill-chip ${i === 0 ? "selected" : ""}" data-context="${s.context}">${s.name}</button>`
            )
            .join("")}
        </div>
        <div class="skill-context">${domain.skills[0].context}</div>
      </div>
    `
    )
    .join("");

  skillsGrid.querySelectorAll(".skill-card").forEach((card) => {
    const contextBox = card.querySelector(".skill-context");
    const chips = card.querySelectorAll(".skill-chip");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("selected"));
        chip.classList.add("selected");
        contextBox.textContent = chip.dataset.context;
      });
    });
  });
}

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    skillTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderSkills(tab.dataset.skillCat);
  });
});

renderSkills("all");

// ============================
// CONTACT FORM (MAILTO BUILDER)
// ============================
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const topic = document.getElementById("senderTopic").value;
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !message) {
    showToast("Please fill in your name and message");
    return;
  }

  const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name}`);
  const body = encodeURIComponent(`Hi Habibie,\n\n${message}\n\nBest regards,\n${name}`);
  window.location.href = `mailto:habib08.ofc@gmail.com?subject=${subject}&body=${body}`;
  showToast("Opening your email client...");
});

// ============================
// GLOBAL KEYBOARD HANDLERS
// ============================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!caseModal.hidden) closeModal();
    if (!mobileDrawer.hidden) closeDrawer();
  }
  if (!caseModal.hidden) {
    if (e.key === "ArrowLeft") modalPrev.click();
    if (e.key === "ArrowRight") modalNext.click();
  }
});
