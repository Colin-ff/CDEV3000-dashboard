const lifeStages = {
  birth: {
    label: "Birth",
    summary: "Perinatal care, early screening and family support are prioritised.",
    strengths: ["Perinatal mental health", "Early diagnostics", "Family-centred care"],
    services: ["Royal Hospital for Women", "Genetic counselling", "Neonatal pathways"],
    projects: ["Healthy Beginnings Data Linkage", "Newborn Screening Translation"],
    trials: ["Maternal wellbeing trial", "Infant respiratory cohort"],
    partners: ["MedTech NSW", "Digital diagnostics partners"],
    funding: ["Early Life Innovation Grant", "Preventive Health Seed Fund"],
    programs: ["Parent education sessions", "Family navigator service"],
    success: "Reduced referral time for high-risk families by 18%."
  },
  childhood: {
    label: "Childhood",
    summary: "Child development, prevention and school-linked health programs are in focus.",
    strengths: ["Child development", "Respiratory health", "Preventive care"],
    services: ["Sydney Children's Hospital", "Community paediatrics", "Allied health"],
    projects: ["Asthma at School", "Digital Child Health Passport"],
    trials: ["Paediatric asthma trial", "Nutrition and activity cohort"],
    partners: ["Education partners", "Remote monitoring companies"],
    funding: ["Child Health Translation Fund", "School Health Partnership"],
    programs: ["School health workshops", "Family care resources"],
    success: "School-linked screening reached 2,400 children this year."
  },
  youth: {
    label: "Youth",
    summary: "Mental health, transition care and youth engagement become the primary lens.",
    strengths: ["Youth mental health", "Digital engagement", "Transition care"],
    services: ["Youth clinics", "Mental health pathways", "Primary care partners"],
    projects: ["Youth Mental Health Navigator", "Transition to Adult Care"],
    trials: ["Digital CBT pilot", "Youth sleep intervention"],
    partners: ["Digital health startups", "Community organisations"],
    funding: ["Youth Mental Health Grants", "Digital Prevention Fund"],
    programs: ["Youth advisory group", "Peer support resources"],
    success: "Youth co-design panel informed 6 active projects."
  },
  adult: {
    label: "Adult",
    summary: "Chronic disease, research translation and workforce collaboration are highlighted.",
    strengths: ["Chronic disease", "Cancer research", "Implementation science"],
    services: ["Prince of Wales Hospital", "Primary care network", "Cancer services"],
    projects: ["Brain Cancer Translation Program", "Cardio-metabolic Data Platform"],
    trials: ["Adaptive oncology trial", "Diabetes prevention pathway"],
    partners: ["Pharma partners", "Device manufacturers", "Analytics providers"],
    funding: ["NHMRC Partnership Project", "Industry Co-investment Call"],
    programs: ["Patient education clinics", "Clinical research concierge"],
    success: "Clinical adoption of validated pathways increased by 23%."
  },
  ageing: {
    label: "Ageing",
    summary: "Healthy ageing, dementia care and long-term community support are prioritised.",
    strengths: ["Healthy ageing", "Dementia care", "Frailty prevention"],
    services: ["Aged care partners", "Memory clinics", "Rehabilitation services"],
    projects: ["Dementia Pathways Network", "Falls Prevention Analytics"],
    trials: ["Healthy ageing lifestyle trial", "Cognitive health cohort"],
    partners: ["Aged care providers", "Assistive technology companies"],
    funding: ["Healthy Ageing Translation Fund", "Aged Care Innovation Grant"],
    programs: ["Carer support sessions", "Community mobility program"],
    success: "Frailty risk screening expanded across 11 community sites."
  }
};

const stakeholderViews = {
  government: {
    label: "Government",
    headline: "Government View",
    purpose:
      "Helps policymakers see whether public investment is creating measurable health, economic and community impact across the precinct.",
    kpis: [
      ["Public Value", "$82m", "+14%", "PV"],
      ["Translation Rate", "68%", "+9%", "TR"],
      ["Population Reach", "1.4m", "+18%", "PR"],
      ["Outcome Indicators", "24", "+5", "OI"]
    ],
    visuals: ["Trend charts", "Geographic impact map", "Population outcomes"],
    recommendations: ["New preventive health funding", "Population data linkage project", "Community trial recruitment", "Industry co-investment brief"]
  },
  industry: {
    label: "Industry",
    headline: "Industry View",
    purpose:
      "Helps companies evaluate RHIP's collaboration capability and reduce investment risk through visible translation pathways and partner history.",
    kpis: [
      ["Translation Time", "14 mo", "-21%", "TT"],
      ["Industry Partnerships", "46", "+12", "IP"],
      ["Commercial Projects", "18", "+4", "CP"],
      ["Partner Satisfaction", "91%", "+6%", "PS"]
    ],
    visuals: ["Partnership network", "Commercialisation timeline", "Partner logos"],
    recommendations: ["Oncology device validation", "Clinical data collaboration", "Government matched funding", "Research team seeking partner"]
  },
  clinicians: {
    label: "Clinicians",
    headline: "Clinician View",
    purpose:
      "Helps clinicians identify research that can improve care, join implementation pathways and discover projects needing clinical collaborators.",
    kpis: [
      ["Research Adoption", "57%", "+11%", "RA"],
      ["Treatment Outcomes", "81%", "+7%", "TO"],
      ["Active Trials", "39", "+8", "AT"],
      ["Clinical Partners", "112", "+16", "CP"]
    ],
    visuals: ["Implementation progress", "Evidence adoption timeline", "Active trials"],
    recommendations: ["New government funding", "Brain cancer research", "Industry partnership opportunity", "Community recruitment campaign"]
  },
  researchers: {
    label: "Researchers",
    headline: "Researcher View",
    purpose:
      "Helps researchers identify funding opportunities, understand research performance and build interdisciplinary collaborations.",
    kpis: [
      ["Grant Funding", "$126m", "+17%", "GF"],
      ["Publications", "1,284", "+132", "PB"],
      ["Citations", "38k", "+19%", "CT"],
      ["Shared Facilities", "21", "+3", "SF"]
    ],
    visuals: ["Funding trends", "Publication statistics", "Citation network"],
    recommendations: ["New NHMRC grants", "Industry seeking collaborators", "Clinicians recruiting partners", "Community engagement event"]
  },
  community: {
    label: "Community",
    headline: "Community View",
    purpose:
      "Helps patients and the public understand services, join research opportunities and engage with health programs across RHIP.",
    kpis: [
      ["Community Engagement", "18k", "+24%", "CE"],
      ["Treatment Access", "76%", "+10%", "TA"],
      ["Education Sessions", "64", "+15", "ES"],
      ["Open Trials", "22", "+6", "OT"]
    ],
    visuals: ["Events calendar", "Trial recruitment", "Public health indicators"],
    recommendations: ["Clinical trial recruitment", "Patient education resources", "Healthy ageing event", "Youth mental health program"]
  }
};

const projects = [
  {
    title: "Brain Cancer Translation Program",
    team: "Neuro-oncology, UNSW, Prince of Wales Hospital",
    stage: "Clinical validation",
    needs: ["Clinicians", "Industry"],
    category: "research",
    summary: "Accelerating biomarker-led treatment pathways for adult brain cancer patients."
  },
  {
    title: "Digital Child Health Passport",
    team: "Paediatrics, community health, data science",
    stage: "Seeking pilot sites",
    needs: ["Government", "Community"],
    category: "clinical",
    summary: "A shared record model for child development checks and family support referrals."
  },
  {
    title: "Healthy Ageing Mobility Network",
    team: "Rehabilitation, aged care providers, biomedical engineering",
    stage: "Partner formation",
    needs: ["Industry", "Community"],
    category: "industry",
    summary: "Testing assistive mobility technology in community and aged care settings."
  },
  {
    title: "Youth Mental Health Navigator",
    team: "Mental health, digital health, youth advisory panel",
    stage: "Funding open",
    needs: ["Government", "Researchers"],
    category: "funding",
    summary: "Co-designed digital navigation for young people moving between care services."
  },
  {
    title: "Diabetes Prevention Pathway",
    team: "Primary care, endocrinology, analytics",
    stage: "Implementation",
    needs: ["Clinicians", "Community"],
    category: "clinical",
    summary: "Translating risk prediction into practical prevention programs for adults."
  },
  {
    title: "Perinatal Mental Health Data Linkage",
    team: "Women's health, informatics, public health",
    stage: "Ethics review",
    needs: ["Researchers", "Government"],
    category: "research",
    summary: "Linking service data to identify early intervention points for families."
  }
];

const trendData = {
  translation: [42, 48, 54, 59, 61, 68],
  funding: [36, 44, 52, 58, 73, 82],
  engagement: [28, 35, 43, 56, 64, 77]
};

const reportSections = ["Overall KPIs", "Life-stage evidence", "Collaboration opportunities", "Funding announcements", "Clinical trials", "Events"];

let state = {
  view: "overview",
  lifeStage: "adult",
  stakeholder: "government",
  projectFilter: "all",
  trendMetric: "translation"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function init() {
  renderStages();
  renderStakeholderTabs();
  renderProjectFilters();
  renderReportChecks();
  bindEvents();
  renderAll();
}

function bindEvents() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  document.addEventListener("click", (event) => {
    const viewTarget = event.target.closest("[data-view-target]");
    if (viewTarget) {
      setView(viewTarget.dataset.viewTarget);
    }

    const scrollTarget = event.target.closest("[data-scroll]");
    if (scrollTarget) {
      $(`#${scrollTarget.dataset.scroll}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  $$(".stakeholder-shortcuts button").forEach((button) => {
    button.addEventListener("click", () => {
      state.stakeholder = button.dataset.stakeholder;
      setView("stakeholders");
    });
  });

  $("#trendMetric")?.addEventListener("change", (event) => {
    state.trendMetric = event.target.value;
    renderLineChart();
  });

  $("#globalSearch").addEventListener("input", renderProjects);

  $("#exportButton").addEventListener("click", () => {
    setView("reports");
    showToast("Draft impact brief generated for the current stakeholder and life-stage lens.");
  });

  $("#dialogConfirm").addEventListener("click", () => {
    showToast("Collaboration request queued for the RHIP coordination team.");
  });
}

function setView(view) {
  state.view = view;
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $$(".view").forEach((section) => section.classList.remove("active"));
  $(`#${view}View`).classList.add("active");
  $("#pageTitle").textContent = view === "overview" ? "Unified Impact Dashboard" : titleCase(view);
  renderAll();
}

function renderAll() {
  const stage = lifeStages[state.lifeStage];
  $("#sidebarLens").textContent = `${stage.label} health`;
  $("#sidebarLensText").textContent = stage.summary;
  $("#lifeStageSummary") && ($("#lifeStageSummary").textContent = stage.label);
  renderOverview();
  renderStakeholderView();
  renderLifelong();
  renderProjects();
  renderReportPreview();
  renderEcosystem();
}

function renderStages() {
  const stageMarkup = Object.entries(lifeStages)
    .map(([key, stage]) => `
      <button class="stage-button" data-stage="${key}">
        <span class="stage-icon">${stageIcon(key)}</span>
        <span>${stage.label}</span>
      </button>
    `)
    .join("");

  $("#stageTrack").innerHTML = stageMarkup;
  $("#stageTrackSecondary").innerHTML = stageMarkup;

  $$(".stage-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.lifeStage = button.dataset.stage;
      renderAll();
      showToast(`Dashboard updated for ${lifeStages[state.lifeStage].label} health.`);
    });
  });
}

function renderOverview() {
  $$(".stage-button").forEach((button) => button.classList.toggle("active", button.dataset.stage === state.lifeStage));
  const stage = lifeStages[state.lifeStage];
  const kpis = [
    ["Research Projects", "248", stage.projects[0], "RP"],
    ["Collaborations", "156", `${stage.partners[0]} active`, "CO"],
    ["Translation Rate", stage.label === "Adult" ? "72%" : "68%", "Research to care", "TR"],
    ["Patients Impacted", "125K+", stage.services[0], "PI"],
    ["Public Value Score", "8.7/10", stage.success, "PV"]
  ];
  $("#overviewKpis").innerHTML = kpis.map(kpiCard).join("");
  $("#achievementTimeline").innerHTML = [
    ["New Brain Cancer Research Program launched", "2 days ago"],
    ["$8.2M government funding awarded", "1 week ago"],
    ["AI diagnostics trial now recruiting", "Current"]
  ].map(([title, copy]) => `<div class="timeline-item"><strong>${title}</strong><span>${copy}</span></div>`).join("");
  $("#noticeList").innerHTML = [
    ["AI in Radiology Project", "Seeking clinician partners", "Clinicians"],
    ["Paediatric Cancer Study", "Seeking industry collaborators", "Industry"],
    ["Mental Health Initiative", "Seeking community partners", "Community"]
  ].map(([tag, copy, chip]) => `<div class="notice"><div><strong>${tag}</strong><span>${copy}</span></div><em>${chip}</em></div>`).join("");
  $("#eventList").innerHTML = [
    ["RHIP precinct showcase", "Next month"],
    [`${stage.label} health forum`, "Open registration"],
    [stage.programs[0], "Community update"]
  ].map(([tag, copy]) => `<div class="event"><strong>${tag}</strong><span>${copy}</span></div>`).join("");
  renderLineChart();
}

function renderLineChart() {
  if (!$("#lineChart")) return;
  const values = trendData[state.trendMetric];
  $("#lineChart").innerHTML = values
    .map((value, index) => `<div class="bar"><span style="height:${value}%"></span><small>Q${index + 1}</small></div>`)
    .join("");
}

function renderStakeholderTabs() {
  $("#stakeholderTabs").innerHTML = Object.entries(stakeholderViews)
    .map(([key, item]) => `<button data-stakeholder="${key}">${item.label}</button>`)
    .join("");
  $$("#stakeholderTabs button").forEach((button) => {
    button.addEventListener("click", () => {
      state.stakeholder = button.dataset.stakeholder;
      renderStakeholderView();
      renderEcosystem();
    });
  });
}

function renderStakeholderView() {
  const view = stakeholderViews[state.stakeholder];
  $$("#stakeholderTabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.stakeholder === state.stakeholder);
  });
  $("#stakeholderHeadline").textContent = view.headline;
  $("#stakeholderPurpose").textContent = view.purpose;
  $("#stakeholderKpis").innerHTML = view.kpis.map(kpiCard).join("");
  $("#stakeholderViz").innerHTML = view.visuals
    .map((title, index) => `
      <div class="viz-card">
        <strong>${title}</strong>
        <div class="mini-bars">${[38, 62, 48, 74, 58].map((value) => `<span style="height:${value + index * 4}%"></span>`).join("")}</div>
      </div>
    `)
    .join("");
  $("#recommendationList").innerHTML = view.recommendations
    .map((item) => `<div class="recommendation"><strong>${item}</strong><span>Matched to ${lifeStages[state.lifeStage].label} health priorities.</span></div>`)
    .join("");
}

function renderLifelong() {
  const stage = lifeStages[state.lifeStage];
  const groups = [
    ["Research strengths", stage.strengths],
    ["Clinical services", stage.services],
    ["Current projects", stage.projects],
    ["Clinical trials", stage.trials],
    ["Industry partners", stage.partners],
    ["Funding opportunities", stage.funding],
    ["Patient programs", stage.programs],
    ["Community support", ["Community navigator", "Public information sessions"]],
    ["Success story", [stage.success]]
  ];
  $("#lifelongGrid").innerHTML = groups
    .map(([title, items]) => `<div class="life-card"><strong>${title}</strong><p>${items.join("<br>")}</p></div>`)
    .join("");
}

function renderProjectFilters() {
  const filters = [
    ["all", "All"],
    ["research", "Research"],
    ["clinical", "Clinical"],
    ["industry", "Industry"],
    ["funding", "Funding"]
  ];
  $("#projectFilters").innerHTML = filters.map(([key, label]) => `<button data-filter="${key}">${label}</button>`).join("");
  $$("#projectFilters button").forEach((button) => {
    button.addEventListener("click", () => {
      state.projectFilter = button.dataset.filter;
      renderProjects();
    });
  });
}

function renderProjects() {
  const query = $("#globalSearch")?.value.trim().toLowerCase() || "";
  $$("#projectFilters button").forEach((button) => button.classList.toggle("active", button.dataset.filter === state.projectFilter));
  const filtered = projects.filter((project) => {
    const matchesFilter = state.projectFilter === "all" || project.category === state.projectFilter;
    const matchesQuery = !query || [project.title, project.team, project.stage, project.summary].join(" ").toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });
  $("#projectGrid").innerHTML = filtered
    .map((project) => `
      <article class="project-card">
        <span class="eyebrow">${project.stage}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="project-meta">${project.needs.map((need) => `<span>${need}</span>`).join("")}</div>
        <p><strong>Team:</strong> ${project.team}</p>
        <div class="project-actions">
          <button class="ghost-button" data-contact="${project.title}">Contact</button>
          <button class="primary-button" data-request="${project.title}">Request</button>
        </div>
      </article>
    `)
    .join("");

  $$("[data-contact], [data-request]").forEach((button) => {
    button.addEventListener("click", () => openProjectDialog(button.dataset.contact || button.dataset.request));
  });
}

function renderReportChecks() {
  $("#reportChecks").innerHTML = reportSections
    .map((section, index) => `
      <label class="check-row">
        <input type="checkbox" ${index < 4 ? "checked" : ""} />
        <span>${section}</span>
      </label>
    `)
    .join("");
  $$("#reportChecks input").forEach((input) => input.addEventListener("change", renderReportPreview));
}

function renderReportPreview() {
  const selected = $$("#reportChecks input")
    .map((input, index) => (input.checked ? reportSections[index] : null))
    .filter(Boolean);
  $("#reportTitle").textContent = `RHIP ${lifeStages[state.lifeStage].label} Health Impact Brief`;
  $("#reportSummary").textContent = `Prepared for the ${stakeholderViews[state.stakeholder].label.toLowerCase()} perspective with current collaboration and translation priorities.`;
  $("#reportBadges").innerHTML = selected.map((item) => `<span>${item}</span>`).join("");
}

function renderEcosystem() {
  const positions = {
    government: ["50%", "5%"],
    industry: ["78%", "32%"],
    clinicians: ["68%", "72%"],
    community: ["22%", "72%"],
    researchers: ["10%", "32%"]
  };
  const nodes = Object.entries(stakeholderViews)
    .map(([key, item]) => {
      const [left, top] = positions[key];
      return `
        <button class="ecosystem-node ${state.stakeholder === key ? "active" : ""}" data-eco="${key}" style="left:${left};top:${top}">
          <strong>${item.label}</strong>
          <span>${item.kpis[0][0]} | ${item.kpis[1][0]}</span>
        </button>
      `;
    })
    .join("");
  $("#ecosystemDiagram").innerHTML = `
    <div class="ecosystem-center">
      <span class="eyebrow">Central platform</span>
      <strong>RHIP Unified Impact Dashboard</strong>
      <p>Shared evidence, opportunities and translation pathways.</p>
    </div>
    ${nodes}
  `;
  $$("[data-eco]").forEach((node) => {
    node.addEventListener("click", () => {
      state.stakeholder = node.dataset.eco;
      setView("stakeholders");
    });
  });
}

function openProjectDialog(title) {
  $("#dialogTitle").textContent = title;
  $("#dialogCopy").textContent =
    "This demo action would notify the project team, include your stakeholder profile and suggest the most relevant next step.";
  $("#contactDialog").showModal();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function kpiCard([label, value, change, icon]) {
  return `
    <article class="kpi-card">
      <div class="kpi-top">
        <span class="kpi-icon">${icon}</span>
      </div>
      <div>
        <strong class="kpi-value">${value}</strong>
        <span class="kpi-label">${label}</span>
        <span class="kpi-change">${change}</span>
      </div>
    </article>
  `;
}

function stageIcon(key) {
  return {
    birth: "B",
    childhood: "C",
    youth: "Y",
    adult: "A",
    ageing: "Ag"
  }[key];
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

init();
