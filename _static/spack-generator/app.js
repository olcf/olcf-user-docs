// The generator's user interface. It knows nothing about any particular
// system: everything system-specific comes from systems/*.js, and the YAML
// comes from templates/<system>.yaml.njk.

import { SYSTEMS } from "./systems/index.js";
import { GPU_NONE } from "./systems/common.js";

const MARKUP = `
  <section class="sg-controls" aria-label="Environment options">
    <label>System: <select data-ref="system" disabled></select></label>
    <label>Toolchain: <select data-ref="toolchain" disabled></select></label>
    <label>GPU support: <select data-ref="gpu" disabled></select></label>
    <!-- The selected system's own dropdowns are added after these. -->
  </section>
  <label>
    <span>Generated <code>spack.yaml</code>:</span>
    <textarea data-ref="output" readonly spellcheck="false"
              aria-label="Generated spack.yaml">Loading template...</textarea>
  </label>
  <div class="sg-actions">
    <button class="sg-primary" type="button" data-ref="copy" disabled>Copy to clipboard</button>
    <button type="button" data-ref="download" disabled>Download spack.yaml</button>
    <span class="sg-status" role="status" aria-live="polite" data-ref="status">Loading template...</span>
  </div>`;

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

// Choices may be plain strings or { value, label } objects.
function normalizeChoices(choices) {
  return choices.map(c => (typeof c === "string" ? { value: c, label: c } : c));
}

// Replace a <select>'s options, keeping the current value if it is still offered.
function setChoices(select, choices) {
  const previous = select.value;
  select.replaceChildren(
    ...normalizeChoices(choices).map(({ value, label }) => new Option(label, value))
  );
  if ([...select.options].some(o => o.value === previous)) {
    select.value = previous;
  }
}

function toYamlComments(message) {
  return String(message).split(/\r?\n/).map(line => `# ${line}`).join("\n");
}

// ---------------------------------------------------------------------------
// The generator
// ---------------------------------------------------------------------------

export function mount(root, baseUrl) {
  root.classList.add("spack-gen");
  root.innerHTML = MARKUP;

  const ui = {};
  root.querySelectorAll("[data-ref]").forEach(el => { ui[el.dataset.ref] = el; });
  const controls = root.querySelector(".sg-controls");

  const nunjucks = window.nunjucks.configure({ autoescape: false });
  const templates = {};         // system id -> template text, fetched on first use
  let optionSelects = [];       // [{ option, select }] for the current system
  let latestUpdate = 0;         // lets a newer update supersede a slower one

  // ----- Reading the current selections -----

  const currentSystem = () => SYSTEMS.find(s => s.id === ui.system.value);

  // { option key: chosen value } for the extra dropdowns currently shown.
  function optionValues() {
    return Object.fromEntries(
      optionSelects
        .filter(({ label }) => !label.hidden)
        .map(({ option, select }) => [option.key, select.value])
    );
  }

  // Everything the template can refer to.
  function templateContext() {
    const system = currentSystem();
    const find = (list, value) => list.find(item => item.value === value);

    return {
      system: { label: system.label, value: system.id },
      os: system.os,
      toolchain: find(system.toolchains, ui.toolchain.value),
      gpu: find([GPU_NONE, system.gpu], ui.gpu.value),
      ...system.resolve(optionValues())
    };
  }

  // ----- Keeping the dropdowns in sync -----

  // Show the extra dropdowns that apply to the current toolchain and GPU, and
  // offer the choices each one currently allows. Done in order, so a dropdown
  // can depend on the ones before it.
  function refreshOptions() {
    const selection = { toolchain: ui.toolchain.value, gpu: ui.gpu.value };
    const chosen = {};

    for (const { option, select, label } of optionSelects) {
      label.hidden = option.when ? !option.when(selection) : false;
      if (label.hidden) continue;

      const choices = typeof option.choices === "function" ? option.choices(chosen, selection) : option.choices;
      setChoices(select, choices);
      chosen[option.key] = select.value;
    }
  }

  // The selected system changed: rebuild every dropdown that depends on it.
  function showSystemControls() {
    const system = currentSystem();

    setChoices(ui.toolchain, system.toolchains);
    setChoices(ui.gpu, [GPU_NONE, system.gpu]);

    optionSelects.forEach(({ label }) => label.remove());
    optionSelects = system.options.map(option => {
      const select = document.createElement("select");
      select.addEventListener("change", () => {
        refreshOptions();
        update();
      });

      const label = document.createElement("label");
      label.append(`${option.label}: `, select);
      controls.appendChild(label);

      return { option, select, label };
    });
    refreshOptions();
  }

  // ----- Producing the YAML -----

  async function loadTemplate(system) {
    if (!(system.id in templates)) {
      const response = await fetch(new URL(`templates/${system.id}.yaml.njk`, baseUrl), { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Template request failed: HTTP ${response.status} ${response.statusText}`);
      }
      const text = await response.text();
      if (!text.trim()) throw new Error(`${system.id}.yaml.njk is empty.`);
      templates[system.id] = text;
    }
    return templates[system.id];
  }

  function showResult(yaml, status, isError = false) {
    ui.output.value = yaml;
    ui.copy.disabled = isError;
    ui.download.disabled = isError;
    setStatus(status, isError);
  }

  function setStatus(message, isError = false) {
    ui.status.textContent = message;
    ui.status.classList.toggle("sg-error", isError);
  }

  // Regenerate the YAML from the current selections.
  async function update() {
    const thisUpdate = ++latestUpdate;
    const system = currentSystem();

    let template;
    try {
      if (!(system.id in templates)) setStatus(`Loading ${system.label} template...`);
      template = await loadTemplate(system);
    } catch (error) {
      console.error("Template loading error:", error);
      if (thisUpdate !== latestUpdate) return;
      showResult(
        [
          "# Unable to load the external YAML template.",
          toYamlComments(error.message || error),
          "#",
          "# Serve this directory over HTTP, for example:",
          "# python3 -m http.server 8000"
        ].join("\n"),
        `Could not load templates/${system.id}.yaml.njk.`,
        true
      );
      return;
    }
    if (thisUpdate !== latestUpdate) return;

    try {
      const yaml = nunjucks.renderString(template, templateContext()).trim() + "\n";
      showResult(yaml, "Template rendered successfully.");
    } catch (error) {
      console.error("Nunjucks rendering error:", error);
      showResult(
        ["# Unable to render spack.yaml.", toYamlComments(error.message || error), ""].join("\n"),
        "The YAML template contains a rendering error.",
        true
      );
    }
  }

  // ----- Buttons -----

  async function copyToClipboard() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(ui.output.value);
      } else {
        ui.output.focus();
        ui.output.select();
        if (!document.execCommand("copy")) throw new Error("Clipboard copy command failed.");
      }
      setStatus("Copied to clipboard.");
    } catch (error) {
      console.error("Clipboard copy error:", error);
      ui.output.focus();
      ui.output.select();
      setStatus("Unable to copy automatically. Select and copy the YAML manually.", true);
    }
  }

  function downloadSpackYaml() {
    const blob = new Blob([ui.output.value], { type: "application/x-yaml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement("a"), { href: url, download: "spack.yaml" });

    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);

    setStatus("Downloaded spack.yaml.");
  }

  // ----- Start up -----

  setChoices(ui.system, SYSTEMS.map(s => ({ value: s.id, label: s.label })));
  showSystemControls();
  [ui.system, ui.toolchain, ui.gpu].forEach(select => { select.disabled = false; });

  ui.system.addEventListener("change", () => { showSystemControls(); update(); });
  // The toolchain and GPU decide which compiler dropdowns apply.
  for (const select of [ui.toolchain, ui.gpu]) {
    select.addEventListener("change", () => { refreshOptions(); update(); });
  }
  ui.copy.addEventListener("click", copyToClipboard);
  ui.download.addEventListener("click", downloadSpackYaml);

  update();
}
