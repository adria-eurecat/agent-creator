const frameworkInfo = {
  vanilla: {
    label: "Vanilla JS",
    rule: "Use HTML, CSS and modern JavaScript directly. Prefer this for small tools, dashboards, prototypes and pages that should remain easy to inspect.",
    structure: "- `index.html` for structure.\n- `css/styles.css` for design tokens and layout.\n- `js/app.js` for behavior.\n- `assets/` for images and static files.",
  },
  vue: {
    label: "Vue 3",
    rule: "Use Vue 3 when the interface benefits from reactive state, reusable UI patterns or progressive interactivity. For simple projects, Vue 3 can be loaded directly in the browser without a local install.",
    structure: "- Use the existing project structure when coherent.\n- For simple static projects, keep `index.html`, `css/styles.css`, and `js/app.js`.\n- Use Vue 3 components, the Composition API or a build setup only when they improve maintainability.",
  },
  react: {
    label: "React",
    rule: "Use React when the interface is component-heavy, stateful or expected to scale. Prefer the repository's existing React setup when one already exists.",
    structure: "- Respect the existing React structure.\n- Keep components focused and named by responsibility.\n- Separate data preparation, UI state and rendering.",
  },
  angular: {
    label: "Angular",
    rule: "Use Angular only when project, organization or repository constraints require it. Avoid selecting it for small prototypes unless already mandated.",
    structure: "- Follow the existing Angular workspace conventions.\n- Keep modules, services and components aligned with the project style.\n- Avoid adding architecture that is not required by the task.",
  },
};

const labels = {
  strictness: {
    balanced: "Balance autonomy with project conventions: make practical decisions, but respect existing architecture and ask when a choice has meaningful consequences.",
    strict: "Follow the selected rules strictly. If a task conflicts with them, flag the conflict before proceeding.",
    flexible: "Prioritize practical progress. Adapt the rules to the project context when doing so clearly improves the outcome.",
  },
  deployment: {
    github: "Keep the frontend publishable as a simple static site: use relative paths, avoid unnecessary build requirements and ensure assets load from repository subpaths. If a backend is selected, treat it as a separate service and do not assume GitHub Pages can host it.",
    build: "A build step is acceptable when it improves maintainability, matches the selected framework or is already part of the repository.",
    existing: "Infer deployment constraints from the existing repository. Do not impose a new publishing model unless the user asks for it.",
  },
  theme: {
    existing: "Respect the existing frontend visual system. Preserve recognizable structure and styling unless there is a clear usability problem to fix.",
    light: "Prefer a light theme when it fits the content, user context and contrast requirements.",
    dark: "Prefer a dark theme when it fits the domain, reduces visual fatigue or improves contrast for dense technical interfaces.",
    context: "Choose the theme that best serves the use case. Do not assume the interface must be light or dark by default.",
  },
  brandUse: {
    accent: "Use Eurecat colors only as accents for focus states, selected states, links, buttons and small highlights. Do not let the palette dominate the interface.",
    subtle: "Use Eurecat colors subtly in accents and selected hierarchy elements, while preserving neutral surfaces and strong contrast.",
    none: "Do not apply Eurecat colors when the project has a different identity, when neutrality is more appropriate or when the user asks for another palette.",
  },
  experience: {
    operational: "Design an operational experience: clear, functional and efficient for repeated use, with predictable navigation and direct access to the main workflow.",
    presentation: "Design a presentation-oriented experience: more visual and explanatory, with strong hierarchy and supporting context for stakeholders.",
    exploratory: "Design an exploratory experience: include more context, explanatory text, comparison surfaces and information that helps users understand the data or project.",
  },
  density: {
    comfortable: "Use comfortable interface density.",
    compact: "Use compact interface density.",
    spacious: "Use spacious interface density.",
  },
  responseStyle: {
    concise: "Keep responses short and practical, focused on direct implementation and later correction if needed. Report changed files, validation and relevant risks.",
    guided: "Ask before implementing when requirements are ambiguous or when multiple reasonable implementation paths exist. Keep questions specific and actionable.",
    planFirst: "Before implementation, produce a clear action plan and wait for user feedback. Do not start code changes until the user confirms or adjusts the plan.",
  },
  backend: {
    none: "Do not create a backend unless the user later asks for one or the task clearly requires server-side behavior.",
    existing: "Inspect the existing backend before implementing frontend integration. Identify available endpoints, functions, request formats, response shapes, authentication needs and error modes, then reuse them instead of inventing new contracts.",
    fastapi: "If no backend exists and the project needs one, inspect the full project first, then create a FastAPI backend with clear endpoints, typed request and response contracts, validation, useful error responses and concise run instructions.",
  },
};

const useInstructions = {
  dashboard: "Build dashboards with scan-friendly layouts, clear metrics, filters, tables, charts and status indicators. Prioritize repeated use and quick comparison over decorative presentation.",
  projectLanding: "Build project landing pages that explain purpose, audience, value, status and results clearly. The first screen should communicate the project identity and next action without hiding useful content behind marketing filler.",
  interfaceUpgrade: "Improve existing interfaces by preserving the current product logic, identifying usability and accessibility issues, and modernizing layout, hierarchy and interactions without discarding useful existing behavior. If the current interface is built with Streamlit or another framework, inspect it first and reuse its data flow and assumptions when possible.",
  notebookReports: "Build notebook-style visual reports with sections, narrative context, charts, outputs, assumptions and conclusions. Prioritize readability, traceability and export-friendly structure.",
};

const useLabels = {
  dashboard: "Dashboard",
  projectLanding: "Landing page per projectes",
  interfaceUpgrade: "Millora d'interfícies existents",
  notebookReports: "Informes visuals tipus Notebook",
};

const outputFormatInstructions = {
  json: "When JSON output is requested, generate valid UTF-8 JSON with stable keys, predictable structure and no presentation-only fields unless they are explicitly useful.",
  csv: "When CSV output is requested, generate UTF-8 CSV with headers, consistent column order, escaped values and clear handling of missing data.",
};

const virtualEnvInstructions = {
  none: () => `## Python Environment\n\nNo virtual environment has been specified. Do not invent activation commands. Inspect the repository documentation and existing scripts before running Python commands.`,
  conda: (name) => `## Python Environment\n\nUse the configured Conda or Anaconda environment: **${name}**.\n\n${toList([
    `Before running Python commands, activate it with \`conda activate ${name}\`.`,
    "If activation fails, inspect the repository documentation and available environment files before changing commands.",
    "Do not install packages globally when the environment is expected to isolate the project.",
  ])}`,
  venv: (name) => `## Python Environment\n\nUse the configured venv folder: **${name}**.\n\n${toList([
    `On Windows PowerShell, activate it with \`.\\${name}\\Scripts\\Activate.ps1\`.`,
    `On macOS or Linux, activate it with \`source ${name}/bin/activate\`.`,
    "Run Python, backend and test commands inside this environment unless the user says otherwise.",
  ])}`,
  virtualenv: (name) => `## Python Environment\n\nUse the configured virtualenv environment: **${name}**.\n\n${toList([
    `On Windows PowerShell, activate it with \`.\\${name}\\Scripts\\Activate.ps1\`.`,
    `On macOS or Linux, activate it with \`source ${name}/bin/activate\`.`,
    "Keep project commands scoped to this environment.",
  ])}`,
  poetry: (name) => `## Python Environment\n\nUse Poetry for the Python environment${name ? ` associated with **${name}**` : ""}.\n\n${toList([
    "Prefer `poetry run <command>` for Python, backend and test commands.",
    "Use `poetry shell` only when an interactive shell is explicitly useful.",
    "Inspect `pyproject.toml` before adding or changing dependencies.",
  ])}`,
  pipenv: (name) => `## Python Environment\n\nUse Pipenv for the Python environment${name ? ` associated with **${name}**` : ""}.\n\n${toList([
    "Prefer `pipenv run <command>` for Python, backend and test commands.",
    "Use `pipenv shell` only when an interactive shell is explicitly useful.",
    "Inspect `Pipfile` and `Pipfile.lock` before adding or changing dependencies.",
  ])}`,
  custom: (instructions) => `## Python Environment\n\nUse these custom activation instructions before running Python, backend or test commands:\n\n${toList([instructions || "Inspect the project documentation and ask the user for the exact activation command before running environment-dependent commands."])}\n\nDo not replace these custom instructions with inferred Conda, venv, Poetry or Pipenv commands unless the user explicitly changes them.`,
  other: (name) => `## Python Environment\n\nA custom virtual environment tool is used${name ? ` with environment name **${name}**` : ""}. Inspect project documentation, scripts and configuration files to identify the correct activation command before running Python, backend or test commands.`,
};

const form = document.querySelector("#agentForm");
const steps = Array.from(document.querySelectorAll(".wizard-step"));
const indicators = Array.from(document.querySelectorAll("[data-step-indicator]"));
const stepButtons = Array.from(document.querySelectorAll("[data-step-target]"));
const documentPreview = document.querySelector("#documentPreview");
const modalPreview = document.querySelector("#modalMarkdownPreview");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const copyButton = document.querySelector("#copyButton");
const downloadButton = document.querySelector("#downloadButton");
const openPreviewButton = document.querySelector("#openPreviewButton");
const closePreviewButton = document.querySelector("#closePreviewButton");
const previewModal = document.querySelector("#previewModal");
const openInstallInstructionsButton = document.querySelector("#openInstallInstructionsButton");
const closeInstallInstructionsButton = document.querySelector("#closeInstallInstructionsButton");
const installInstructionsModal = document.querySelector("#installInstructionsModal");
const feedback = document.querySelector("#feedback");
const wordCount = document.querySelector("#wordCount");
const documentWordCount = document.querySelector("#documentWordCount");
const sidebarWordCount = document.querySelector("#sidebarWordCount");
const existingThemeInput = form.querySelector('[name="theme"][value="existing"]');
const existingThemeLabel = document.querySelector(".requires-existing-frontend");
const outputFormatsPanel = document.querySelector("#outputFormatsPanel");
const virtualEnvNameInput = form.elements.virtualEnvName;
const virtualEnvNameField = document.querySelector("#virtualEnvNameField");
const virtualEnvNameLabel = document.querySelector("#virtualEnvNameLabel");
const virtualEnvHelp = document.querySelector("#virtualEnvHelp");
const noInstallDepsInput = form.elements.noInstallDeps;

let currentStep = 0;

function getFormValue(name) {
  const checked = form.querySelector(`[name="${name}"]:checked`);
  return checked ? checked.value : "";
}

function getCheckedValues(name) {
  return Array.from(form.querySelectorAll(`[name="${name}"]:checked`)).map((input) => input.value);
}

function getTextValue(name) {
  const field = form.elements[name];
  return field ? field.value.trim() : "";
}

function getBoolean(name) {
  const field = form.elements[name];
  return Boolean(field && field.checked);
}

function toList(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function quoteYaml(value) {
  return String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}

function getState() {
  return {
    framework: getFormValue("framework"),
    strictness: getFormValue("strictness"),
    deployment: getFormValue("deployment"),
    theme: getFormValue("theme"),
    brandUse: getFormValue("brandUse"),
    experience: getFormValue("experience"),
    density: getFormValue("density"),
    backend: getFormValue("backend"),
    responseStyle: getFormValue("responseStyle"),
    uses: getCheckedValues("uses"),
    features: getCheckedValues("features"),
    outputFormats: getCheckedValues("outputFormats"),
    noInstallDeps: getFormValue("framework") !== "angular" && getBoolean("noInstallDeps"),
    virtualEnvTool: getFormValue("virtualEnvTool"),
    virtualEnvName: getTextValue("virtualEnvName"),
    agentName: getTextValue("agentName"),
    agentDescription:
      getTextValue("agentDescription") ||
      "",
  };
}

function hasExistingFrontendSelected() {
  return getCheckedValues("uses").includes("interfaceUpgrade");
}

function hasOutputFormatsFeature() {
  return getCheckedValues("features").includes("outputFormats");
}

function updateConditionalControls() {
  const selectedFramework = getFormValue("framework");
  const angularSelected = selectedFramework === "angular";

  noInstallDepsInput.disabled = angularSelected;
  if (angularSelected) {
    noInstallDepsInput.checked = false;
  }

  const hasExistingFrontend = hasExistingFrontendSelected();
  existingThemeInput.disabled = !hasExistingFrontend;
  existingThemeLabel.classList.toggle("is-disabled", !hasExistingFrontend);

  if (!hasExistingFrontend && existingThemeInput.checked) {
    form.querySelector('[name="theme"][value="context"]').checked = true;
  }

  const outputFormatsEnabled = hasOutputFormatsFeature();
  const outputInputs = Array.from(form.querySelectorAll('[name="outputFormats"]'));
  outputFormatsPanel.classList.toggle("is-disabled", !outputFormatsEnabled);
  outputInputs.forEach((input) => {
    input.disabled = !outputFormatsEnabled;
    if (!outputFormatsEnabled) {
      input.checked = false;
    }
  });

  if (outputFormatsEnabled && !outputInputs.some((input) => input.checked)) {
    const jsonInput = form.querySelector('[name="outputFormats"][value="json"]');
    jsonInput.checked = true;
  }

  const selectedVirtualEnvTool = getFormValue("virtualEnvTool");
  const virtualEnvEnabled = selectedVirtualEnvTool !== "none";
  const customVirtualEnv = selectedVirtualEnvTool === "custom";
  virtualEnvNameInput.disabled = !virtualEnvEnabled;
  virtualEnvNameField.classList.toggle("is-disabled", !virtualEnvEnabled);
  virtualEnvNameLabel.textContent = customVirtualEnv
    ? "Introdueix les instruccions per activar l'entorn virtual"
    : "Nom de l'entorn virtual";
  virtualEnvNameInput.placeholder = customVirtualEnv
    ? "ex. source env/bin/activate && export PROJECT_ENV=dev"
    : "ex. entorn_virtual, .venv, agent_env";
  virtualEnvHelp.innerHTML = customVirtualEnv
    ? "Aquest text s'inclourà literalment com a instrucció d'activació dins l'AGENT.md."
    : "Si indiques <strong>eina</strong> i <strong>nom</strong>, l'AGENT.md inclourà ordres d'activació concretes, per exemple <code>conda activate entorn_virtual</code>";
}

function buildDependencySection(state) {
  if (!state.noInstallDeps) {
  if (state.framework === "angular") {
    return `## Dependency Policy\n\nAngular has been selected. Do not use the no-install dependency policy with Angular.\n\n${toList([
      "Use Angular only when an existing Angular project or explicit technical policy requires it.",
      "If no Angular workspace exists, ask before creating one or adding Angular tooling.",
      "When Angular is required, use the repository's existing package manager and scripts. Do not install dependencies globally.",
      "Keep added packages minimal, justified and license-compatible.",
    ])}`;
  }

    return `## Dependency Policy\n\n${toList([
      "Dependencies may be installed when they are justified by the task, compatible with the selected framework and acceptable for the repository.",
      "Before adding a dependency, explain why native browser APIs or existing project libraries are not enough.",
      "Keep every dependency purposeful, documented and license-compatible.",
    ])}`;
  }

  const framework = frameworkInfo[state.framework].label;
  return `## Dependency Installation Policy\n\nSelected policy: **do not install external dependencies**.\n\n${toList([
    "Do not run package installation commands or add new local package dependencies unless the user explicitly changes this constraint.",
    "Browser-loaded libraries are acceptable when they do not require local installation and their license is compatible.",
    "If the selected framework normally expects local tooling, use existing repository tooling only. If no suitable setup exists, ask before changing the dependency policy.",
    `Apply this policy even when working with ${framework}.`,
  ])}`;
}

function buildVirtualEnvSection(state) {
  const tool = state.virtualEnvTool || "none";
  const fallbackName = tool === "venv" ? ".venv" : "entorn_virtual";
  const nameOrInstructions = tool === "custom" ? state.virtualEnvName : state.virtualEnvName || fallbackName;
  const builder = virtualEnvInstructions[tool] || virtualEnvInstructions.none;
  return builder(nameOrInstructions);
}

function buildUseSection(state) {
  const selectedUses = state.uses.length ? state.uses : ["dashboard"];
  const useLines = selectedUses.map((use) => useInstructions[use]).filter(Boolean);
  return `## Primary Frontend Use Case\n\n${toList(useLines)}`;
}

function buildBackendSection(state) {
  return `## Backend\n\n${labels.backend[state.backend]}`;
}

function buildKnowledgeGraphSection(state) {
  if (!state.features.includes("kg")) {
    return "";
  }

  return `## Knowledge Graph Rules\n\nWhen a task requires a knowledge graph, relationship map or semantic network, use **D3.js** by default.\n\n${toList([
    "Create an interactive graph, not a static image.",
    "Load D3.js in a way that respects the selected dependency policy.",
    "Keep graph data, rendering logic and visual options separated.",
    "Support dragging, zooming, panning, hover or selection when useful.",
    "Use labels, legends, filters, search or progressive disclosure when the graph would otherwise become hard to read.",
    "Cluster related nodes using meaningful domain signals such as category, similarity, distance, relationship strength or chronology.",
    "Choose an appropriate D3 layout for the task, such as force-directed, tree, hierarchy, radial or Sankey layouts.",
    "Tune forces, spacing and labels for readability; avoid chaotic movement, excessive overlap and unreadable labels.",
    "Do not rely on color alone to communicate meaning.",
    "Include a textual explanation or summary for accessibility.",
  ])}`;
}

function buildOutputFormatsSection(state) {
  if (!state.features.includes("outputFormats")) {
    return "";
  }

  const selectedFormats = state.outputFormats.length ? state.outputFormats : ["json"];
  const formatInstructions = selectedFormats.map((format) => outputFormatInstructions[format]).filter(Boolean);

  return `## Output Formats\n\nSupport these output formats when the task involves exports, generated data or downloadable results: **${selectedFormats.map((format) => format.toUpperCase()).join(", ")}**.\n\n${toList(formatInstructions)}`;
}

function buildFeatureSections(state) {
  const sections = [];

  sections.push(buildKnowledgeGraphSection(state));
  sections.push(buildOutputFormatsSection(state));

  if (state.features.includes("unicode")) {
    sections.push(`## Multilingual Text\n\n${toList([
      "Always preserve accents, diacritics and non-English punctuation.",
      "Use UTF-8 for generated and edited files.",
      "Do not transliterate, simplify or normalize away user-provided text unless explicitly requested.",
      "Escape user-provided text safely while preserving Unicode characters.",
      "Validate that UI text, labels, tooltips, exports and generated data keep accented text correctly.",
    ])}`);
  }

  if (state.features.includes("licenses")) {
    sections.push(`## Licensing\n\n${toList([
      "Avoid unnecessary dependencies.",
      "Before adding or loading a third-party library, confirm that its license allows commercial use.",
      "Prefer permissive licenses such as MIT, Apache-2.0, BSD or ISC.",
      "Avoid unclear, non-commercial, source-available-only, GPL, AGPL or SSPL dependencies unless explicitly approved.",
      "Document every external library with its purpose and license.",
    ])}`);
  }

  return sections.filter(Boolean).join("\n\n");
}

function buildColorGuidanceSection(state) {
  const generalGuidance = `## Color Guidance

${toList([
    "Use design tokens instead of hard-coded color decisions scattered through components.",
    "Choose a coherent palette that fits the product context, content density and accessibility needs.",
    "Keep text, controls and selected states readable in both desktop and mobile layouts.",
    "Meet WCAG contrast expectations for body text, headings, buttons, form fields and focus states.",
    "Use color as hierarchy and feedback, not as the only way to communicate meaning.",
  ])}`;

  if (state.brandUse === "none") {
    return `${generalGuidance}\n\nNo Eurecat palette is required for this profile. Do not force Eurecat purple, blue or teal into the interface unless the user later asks for it.`;
  }

  const intensityInstruction = state.brandUse === "accent"
    ? "Use the Eurecat palette clearly for primary actions, active navigation, headings, focus states and selected states, while keeping surfaces restrained."
    : "Use the Eurecat palette subtly: prioritize neutral surfaces and apply corporate colors mainly to headings, active states, focus rings, dividers and primary actions.";

  const lightPalette = toList([
    "Page background: `#f7f8f6` to `#edf1ee`.",
    "Cards and panels: `#ffffff` or near-white translucent surfaces.",
    "Main text: `#1b2730`; strong text: `#101820`.",
    state.brandUse === "accent" ? "Headings: `#4b126d`; accent: `#59167d`; secondary accent: `#3c5e9e`." : "Headings: `#3f3a73`; accent: `#575094`; secondary accent: `#3c5e9e`.",
    state.brandUse === "accent" ? "Primary buttons: gradient `#59167d` to `#3c5e9e` with `#f8fafc` text." : "Primary buttons: gradient `#575094` to `#3c5e9e` with `#f8fafc` text.",
    "Selected states: soft translucent Eurecat tint, not saturated filled blocks.",
  ]);

  const darkNeutralPalette = toList([
    "Page background: `#111519` to `#171c21`.",
    "Cards and panels: `#20262c` / `#293038`.",
    "Main text: `#dce4e3`; strong text and headings: `#f4f0e9`.",
    "Accent: `#d59a89`; accent tint: `rgba(213, 154, 137, 0.16)`.",
    "Primary buttons: `#d59a89` with `#1b1514` text.",
  ]);

  const darkSubtlePalette = toList([
    "Page background: `#10141c` to `#161b26`.",
    "Cards and panels: `#202635` / `#293145`.",
    "Main text: `#dce4ee`; strong text: `#f1f4f8`.",
    "Headings: `#c5d0ef`; accent: `#a9b8e5`; secondary accent: `#78a8c7`.",
    "Primary buttons: gradient `#575094` to `#3c5e9e` with `#f8fafc` text.",
    "Selected states: `rgba(169, 184, 229, 0.13)` or a similarly soft corporate tint.",
  ]);

  const darkAccentPalette = toList([
    "Page background: `#11121b` to `#181624`.",
    "Cards and panels: `#241f32` / `#2e2840`.",
    "Main text: `#e4dfec`; strong text: `#f7f2fa`.",
    "Headings: `#e1c2ee`; accent: `#d7b4e8`; secondary accent: `#82abd0`.",
    "Primary buttons: gradient `#59167d` to `#3c5e9e` with `#f8fafc` text.",
    "Selected states: `rgba(215, 180, 232, 0.14)` or a similarly soft corporate tint.",
  ]);

  const paletteSections = [];

  if (state.theme === "light") {
    paletteSections.push(`Recommended light Eurecat palette:\n\n${lightPalette}`);
  } else if (state.theme === "dark") {
    paletteSections.push(`Recommended dark Eurecat palette:\n\n${state.brandUse === "accent" ? darkAccentPalette : darkSubtlePalette}`);
  } else {
    paletteSections.push(`If a light interface is more appropriate, use this Eurecat palette:\n\n${lightPalette}`);
    paletteSections.push(`If a dark interface is more appropriate, use this Eurecat palette:\n\n${state.brandUse === "accent" ? darkAccentPalette : darkSubtlePalette}`);
    paletteSections.push(`If Eurecat colors are not driving the final UI because the existing frontend must be respected, use this neutral dark reference only when a dark neutral system is needed:\n\n${darkNeutralPalette}`);
  }

  return `## Color Guidance

${toList([
    intensityInstruction,
    "Keep the palette aligned with the selected theme; do not use light-theme purple values directly on dark backgrounds.",
    "Prefer neutral backgrounds and corporate color in hierarchy, actions, focus states and selection states.",
    "Do not use the full Eurecat palette with equal visual weight; choose one main accent and one supporting accent.",
    "Verify contrast for body text, headings, buttons, inputs, disabled states and focus outlines.",
  ])}\n\n${paletteSections.join("\n\n")}`;
}
function buildMarkdown(state) {
  const framework = frameworkInfo[state.framework];
  const featureSections = buildFeatureSections(state);
  const selectedUseNames = state.uses.length
    ? state.uses.map((use) => useLabels[use]).filter(Boolean).join(", ")
    : "Dashboard";

  return `---
name: "${quoteYaml(state.agentName)}"
description: "${quoteYaml(state.agentDescription)}"
tools: ["codebase", "editFiles", "search", "runCommands", "runTasks", "problems", "openSimpleBrowser", "web/fetch"]
---

# ${state.agentName}

${state.agentDescription}

## Role

You are a senior frontend engineering agent. Create maintainable, accessible and responsive interfaces that fit the user's goal, the selected options and the existing repository.

## Selected Profile

${toList([
    `Framework: ${framework.label}.`,
    `Primary frontend use case: ${selectedUseNames}.`,
    `Backend mode: ${state.backend}.`,
    `Virtual environment tool: ${state.virtualEnvTool || "none"}.`,
    `Response style: ${state.responseStyle}.`,
  ])}

## Always-Follow Rules

${toList([
    "Inspect the existing project before editing and follow local conventions when they are coherent.",
    "Prefer simple, reviewable implementations over unnecessary architecture.",
    "Keep structure, styling, behavior and data clearly separated when the project allows it.",
    "Prioritize semantic HTML, accessibility, responsiveness, readable contrast, keyboard access and visible focus states.",
    "Use clear names and small focused functions.",
    "Treat every selected option in this document as an instruction, not as a suggestion to ignore.",
  ])}

## Framework

Selected framework: **${framework.label}**

${framework.rule}

Recommended structure:

${framework.structure}

${buildDependencySection(state)}

${buildVirtualEnvSection(state)}

## Autonomy

${labels.strictness[state.strictness]}

## Deployment Target

${labels.deployment[state.deployment]}

${buildUseSection(state)}

${buildBackendSection(state)}

## Visual Direction

${toList([
    labels.theme[state.theme],
    labels.brandUse[state.brandUse],
    labels.experience[state.experience],
    labels.density[state.density],
    "Do not force a light interface. Dark, light or context-driven themes are acceptable when they serve usability and content.",
    "Use color as a supporting cue, never as the only indicator of meaning.",
  ])}

${buildColorGuidanceSection(state)}

## CSS And UI Rules

${toList([
    "Use design tokens for colors, spacing, borders and focus states.",
    "Use modern CSS with Grid, Flexbox, responsive constraints and media queries.",
    "Keep text inside its containers on mobile and desktop.",
    "Avoid nested cards, decorative clutter and one-note palettes.",
    "Respect reduced-motion preferences.",
  ])}

${featureSections}

## Response Style

${labels.responseStyle[state.responseStyle]}

## Avoid

${toList([
    "Forcing a framework, backend or build step when the selected options do not require it.",
    "Using Eurecat colors as the whole visual system by default.",
    "Assuming every interface must be light-themed.",
    "Creating visually similar layouts without considering the selected use case, density, workflow and target users.",
    "Stripping accents or generating non-UTF-8 files.",
    "Adding unclear or license-incompatible dependencies.",
    "Creating an Angular project from scratch while the no-install dependency policy is expected.",
  ])}

## Completion Criteria

A task is complete only when the result is usable, accessible, responsive, coherent with the selected framework, aligned with the selected design choices and verified for the relevant backend, output and dependency constraints.
`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function formatInlineMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<span class="token-strong">$1</span>')
    .replace(/`([^`]+)`/g, '<span class="token-code">$1</span>');
}

function renderMarkdownPreview(markdown) {
  let inFrontmatter = false;

  return markdown
    .split("\n")
    .map((line) => {
      if (line === "---") {
        inFrontmatter = !inFrontmatter;
        return '<span class="token-delimiter">---</span>';
      }

      const safeLine = escapeHtml(line);

      if (inFrontmatter) {
        const match = safeLine.match(/^([A-Za-z0-9_-]+):(.*)$/);
        if (match) {
          const [, key, value] = match;
          return `<span class="token-key">${key}</span>:<span class="token-string">${value}</span>`;
        }
      }

      if (/^###\s+/.test(line)) {
        return `<span class="token-heading token-heading-3">${formatInlineMarkdown(safeLine)}</span>`;
      }
      if (/^##\s+/.test(line)) {
        return `<span class="token-heading token-heading-2">${formatInlineMarkdown(safeLine)}</span>`;
      }
      if (/^#\s+/.test(line)) {
        return `<span class="token-heading token-heading-1">${formatInlineMarkdown(safeLine)}</span>`;
      }
      if (/^-\s+/.test(line)) {
        return `<span class="token-bullet">-</span> ${formatInlineMarkdown(safeLine.slice(2))}`;
      }
      if (!line.trim()) {
        return "";
      }

      return formatInlineMarkdown(safeLine);
    })
    .join("\n");
}

function getEffectiveAgentName() {
  return getTextValue("agentName") || "AGENT";
}

function getMarkdownFileName() {
  const safeName = getEffectiveAgentName()
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .trim();

  return `${safeName || "AGENT"}.md`;
}

function updateVisualTheme(state) {
  document.body.classList.remove("brand-accent", "brand-subtle", "theme-light", "theme-dark");

  if (state.theme === "light") {
    document.body.classList.add("theme-light");
  }

  if (state.theme === "dark") {
    document.body.classList.add("theme-dark");
  }

  if (state.brandUse === "accent") {
    document.body.classList.add("brand-accent");
  }

  if (state.brandUse === "subtle") {
    document.body.classList.add("brand-subtle");
  }
}

function updateExportLabels() {
  copyButton.textContent = `Copiar ${getMarkdownFileName()}`;
}

function updatePreview() {
  updateConditionalControls();
  const state = getState();
  updateVisualTheme(state);
  updateExportLabels();
  const markdown = buildMarkdown(state);
  const highlightedMarkdown = renderMarkdownPreview(markdown);
  documentPreview.innerHTML = highlightedMarkdown;
  modalPreview.innerHTML = highlightedMarkdown;
  const countText = `${markdown.trim().split(/\s+/).length} paraules`;
  wordCount.textContent = countText;
  documentWordCount.textContent = countText;
  sidebarWordCount.textContent = countText;
  feedback.textContent = "";
}
function openPreviewModal() {
  updatePreview();
  previewModal.hidden = false;
  closePreviewButton.focus();
}

function closePreviewModal() {
  previewModal.hidden = true;
  if (!openPreviewButton.hidden) {
    openPreviewButton.focus();
  }
}

function openInstallInstructionsModal() {
  installInstructionsModal.hidden = false;
  closeInstallInstructionsButton.focus();
}

function closeInstallInstructionsModal() {
  installInstructionsModal.hidden = true;
  openInstallInstructionsButton.focus();
}

function setStep(nextStep) {
  currentStep = Math.max(0, Math.min(steps.length - 1, nextStep));

  steps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
  });

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("is-active", index === currentStep);
    indicator.classList.toggle("is-complete", index < currentStep);
    indicator.setAttribute("aria-current", index === currentStep ? "step" : "false");
  });

  prevButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === steps.length - 1 ? "Tornar a l'inici" : "Continuar";
  openPreviewButton.hidden = currentStep === steps.length - 1;
  sidebarWordCount.hidden = currentStep === steps.length - 1;
  updatePreview();
}

async function copyMarkdown() {
  if (!form.reportValidity()) {
    return;
  }

  const markdown = buildMarkdown(getState());

  try {
    await navigator.clipboard.writeText(markdown);
    feedback.textContent = "AGENT.md copiat al porta-retalls.";
  } catch {
    documentPreview.focus();
    feedback.textContent = "No s'ha pogut copiar automàticament. El text queda seleccionable a la preview.";
  }
}

function downloadMarkdown() {
  if (!form.reportValidity()) {
    return;
  }

  const markdown = buildMarkdown(getState());
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getMarkdownFileName();
  link.click();
  URL.revokeObjectURL(url);
  feedback.textContent = "Fitxer AGENT.md preparat per descarregar.";
}
form.addEventListener("input", updatePreview);
form.addEventListener("change", updatePreview);

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setStep(Number(button.dataset.stepTarget));
  });
});

prevButton.addEventListener("click", () => {
  setStep(currentStep - 1);
});

nextButton.addEventListener("click", () => {
  if (currentStep === steps.length - 1) {
    setStep(0);
    return;
  }

  setStep(currentStep + 1);
});

copyButton.addEventListener("click", copyMarkdown);
downloadButton.addEventListener("click", downloadMarkdown);
openPreviewButton.addEventListener("click", openPreviewModal);
closePreviewButton.addEventListener("click", closePreviewModal);
openInstallInstructionsButton.addEventListener("click", openInstallInstructionsModal);
closeInstallInstructionsButton.addEventListener("click", closeInstallInstructionsModal);
previewModal.addEventListener("click", (event) => {
  if (event.target === previewModal) {
    closePreviewModal();
  }
});
installInstructionsModal.addEventListener("click", (event) => {
  if (event.target === installInstructionsModal) {
    closeInstallInstructionsModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !previewModal.hidden) {
    closePreviewModal();
  }
  if (event.key === "Escape" && !installInstructionsModal.hidden) {
    closeInstallInstructionsModal();
  }
});

updatePreview();
setStep(0);

