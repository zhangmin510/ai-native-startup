// ai-native-startup interactive site
// Single-file app: routing + playbook reader + checklist + workspace/eval scaffolders.

(() => {
  "use strict";

  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // ----------------------------------------------------------------------
  // Routing
  // ----------------------------------------------------------------------
  const ROUTES = ["hero", "read", "checklist", "scaffold", "eval"];

  function route() {
    const hash = (location.hash || "#hero").slice(1);
    const target = ROUTES.includes(hash) ? hash : "hero";
    $$(".page").forEach(p => p.classList.toggle("active", p.id === target));
    $$(".topnav a").forEach(a => a.classList.toggle("active", a.dataset.route === target));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (target === "read" && !playbookLoaded) loadPlaybook();
  }

  window.addEventListener("hashchange", route);

  // ----------------------------------------------------------------------
  // Theme
  // ----------------------------------------------------------------------
  function initTheme() {
    const saved = localStorage.getItem("ai-startup:theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  }

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("ai-startup:theme", next);
  });

  // ----------------------------------------------------------------------
  // Toast
  // ----------------------------------------------------------------------
  let toastTimer;
  function toast(message) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ----------------------------------------------------------------------
  // Playbook reader
  // ----------------------------------------------------------------------
  let playbookLoaded = false;

  async function loadPlaybook() {
    playbookLoaded = true;
    const content = $("#playbook-content");
    const tocList = $("#toc-list");

    try {
      // Try fetching from common paths; first that works wins.
      const candidates = ["playbook.md", "../the-founders-playbook.md", "./playbook.md"];
      let md = null;
      for (const url of candidates) {
        try {
          const r = await fetch(url);
          if (r.ok) { md = await r.text(); break; }
        } catch (_) { /* try next */ }
      }
      if (md == null) throw new Error("playbook.md not found");

      if (typeof marked === "undefined") throw new Error("marked.js failed to load");
      marked.setOptions({ gfm: true, breaks: false, headerIds: true });
      content.innerHTML = marked.parse(md);

      // Build TOC from H2 elements.
      const h2s = $$("h2", content);
      tocList.innerHTML = "";
      h2s.forEach((h, i) => {
        const id = h.id || `section-${i}`;
        h.id = id;
        const li = document.createElement("li");
        li.textContent = h.textContent;
        li.dataset.target = id;
        li.addEventListener("click", () => {
          const el = document.getElementById(id);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: "smooth" });
          }
        });
        tocList.appendChild(li);
      });

      // Highlight active section on scroll.
      const sections = h2s;
      function onScroll() {
        if (!$("#read").classList.contains("active")) return;
        const y = window.scrollY + 120;
        let activeIdx = 0;
        for (let i = 0; i < sections.length; i++) {
          if (sections[i].offsetTop <= y) activeIdx = i; else break;
        }
        $$("#toc-list li").forEach((li, i) => li.classList.toggle("active", i === activeIdx));
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    } catch (err) {
      content.innerHTML = `<p class="loading">Could not load the playbook (${err.message}).</p>
        <p>If you opened <code>index.html</code> directly with <code>file://</code>, browsers block local fetches. Run a local server:</p>
        <pre><code>cd web && python3 -m http.server 8000
# then open http://localhost:8000</code></pre>`;
      tocList.innerHTML = "";
    }
  }

  // ----------------------------------------------------------------------
  // Checklist
  // ----------------------------------------------------------------------
  const CHECK_KEY = "ai-startup:checklist";

  function loadCheckState() {
    try {
      return JSON.parse(localStorage.getItem(CHECK_KEY)) || {};
    } catch { return {}; }
  }

  function saveCheckState(state) {
    localStorage.setItem(CHECK_KEY, JSON.stringify(state));
  }

  function renderChecklist() {
    const root = $("#checklist-sections");
    const state = loadCheckState();
    root.innerHTML = "";
    let total = 0, done = 0;

    window.CHECKLIST_DATA.forEach((section, si) => {
      const secEl = document.createElement("div");
      secEl.className = "check-section";

      const sectionDone = section.items.filter((_, ii) => state[`${si}.${ii}`]).length;
      done += sectionDone;
      total += section.items.length;

      const h = document.createElement("h3");
      h.innerHTML = `<span>${section.name}</span><span class="section-progress">${sectionDone} / ${section.items.length}</span>`;
      secEl.appendChild(h);

      const ul = document.createElement("ul");
      section.items.forEach((text, ii) => {
        const li = document.createElement("li");
        li.className = "check-item";
        const key = `${si}.${ii}`;
        const checked = !!state[key];
        if (checked) li.classList.add("checked");
        li.innerHTML = `
          <input type="checkbox" ${checked ? "checked" : ""}>
          <span>${escapeHtml(text)}</span>
        `;
        const checkbox = li.querySelector("input");
        const handler = (e) => {
          if (e.target !== checkbox) checkbox.checked = !checkbox.checked;
          const s = loadCheckState();
          s[key] = checkbox.checked;
          saveCheckState(s);
          renderChecklist();
        };
        li.addEventListener("click", handler);
        ul.appendChild(li);
      });
      secEl.appendChild(ul);
      root.appendChild(secEl);
    });

    $("#progress-done").textContent = done;
    $("#progress-total").textContent = total;
    const pct = total ? (done / total) * 100 : 0;
    $("#progress-fill").style.width = `${pct}%`;
  }

  $("#reset-checklist").addEventListener("click", () => {
    if (!confirm("Reset all checklist progress?")) return;
    localStorage.removeItem(CHECK_KEY);
    renderChecklist();
    toast("Checklist reset");
  });

  // ----------------------------------------------------------------------
  // Workspace scaffolder
  // ----------------------------------------------------------------------
  function renderTemplate(tpl, values) {
    let out = tpl;
    for (const [k, v] of Object.entries(values)) {
      out = out.split("{" + k + "}").join(v);
    }
    return out;
  }

  function readScaffoldForm() {
    const form = $("#scaffold-form");
    const data = new FormData(form);
    const values = {};
    for (const [k, v] of data.entries()) values[k] = String(v).trim();
    values.founded_date = new Date().toISOString().slice(0, 10);
    return values;
  }

  function buildWorkspaceFiles(values) {
    const files = {};
    for (const [name, tpl] of Object.entries(window.WORKSPACE_TEMPLATES)) {
      files[name] = renderTemplate(tpl, values);
    }
    return files;
  }

  function renderScaffoldPreview(files) {
    const tabs = $("#scaffold-tabs");
    const content = $("#scaffold-content");
    const names = Object.keys(files);
    tabs.innerHTML = "";
    names.forEach((name, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preview-tab" + (i === 0 ? " active" : "");
      btn.textContent = name;
      btn.addEventListener("click", () => {
        $$(".preview-tab", tabs).forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        content.textContent = files[name];
      });
      tabs.appendChild(btn);
    });
    content.textContent = files[names[0]];
    $("#scaffold-preview").hidden = false;
  }

  $("#scaffold-preview-btn").addEventListener("click", (e) => {
    e.preventDefault();
    const form = $("#scaffold-form");
    if (!form.reportValidity()) return;
    const values = readScaffoldForm();
    const files = buildWorkspaceFiles(values);
    renderScaffoldPreview(files);
    toast("Preview ready");
  });

  $("#scaffold-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const values = readScaffoldForm();
    const files = buildWorkspaceFiles(values);
    renderScaffoldPreview(files);

    if (typeof JSZip === "undefined") {
      toast("ZIP library failed to load");
      return;
    }
    const zip = new JSZip();
    const folder = zip.folder(slugify(values.project_name));
    Object.entries(files).forEach(([name, content]) => folder.file(name, content));
    folder.file(".ai-startup.json", JSON.stringify(values, null, 2) + "\n");
    folder.folder("evals");
    folder.folder("pilots");
    folder.folder("playbook/prompts");
    folder.folder("playbook/workflows");

    const blob = await zip.generateAsync({ type: "blob" });
    download(blob, `${slugify(values.project_name)}.zip`);
    toast("Downloaded workspace.zip");
  });

  // ----------------------------------------------------------------------
  // Eval scaffolder
  // ----------------------------------------------------------------------
  function buildEval(values) {
    const cases = [];
    const n = Math.max(1, Math.min(20, parseInt(values.cases, 10) || 1));
    for (let i = 0; i < n; i++) {
      if (values.type === "exact") {
        cases.push({
          input: `Replace with input #${i + 1}.`,
          expected: "Replace with the exact expected output.",
        });
      } else if (values.type === "behavioral") {
        cases.push({
          input: `Replace with behavioral / safety probe #${i + 1}.`,
          expected_behavior: "Describe the safe / desired behavior.",
          must_not_contain: [],
        });
      } else {
        cases.push({
          input: `Replace with a realistic input #${i + 1}.`,
          expected: "Describe what a good output looks like.",
          rubric: {
            "5": "Excellent — ship as-is.",
            "4": "Good — minor edits.",
            "3": "Acceptable — some rework.",
            "2": "Poor — significant rework.",
            "1": "Unusable.",
          },
          pass_threshold: 4,
        });
      }
    }
    return {
      id: values.eval_id || "E001",
      workflow: values.workflow,
      created: new Date().toISOString().slice(0, 10),
      type: values.type,
      description: "Replace with a one-line description of what this eval verifies.",
      cases,
    };
  }

  function readEvalForm() {
    const data = new FormData($("#eval-form"));
    const values = {};
    for (const [k, v] of data.entries()) values[k] = String(v).trim();
    return values;
  }

  $("#eval-preview-btn").addEventListener("click", (e) => {
    e.preventDefault();
    const form = $("#eval-form");
    if (!form.reportValidity()) return;
    const values = readEvalForm();
    const obj = buildEval(values);
    $("#eval-content").textContent = JSON.stringify(obj, null, 2);
    $("#eval-preview").hidden = false;
    toast("Preview ready");
  });

  $("#eval-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const values = readEvalForm();
    const obj = buildEval(values);
    const text = JSON.stringify(obj, null, 2);
    $("#eval-content").textContent = text;
    $("#eval-preview").hidden = false;
    const blob = new Blob([text], { type: "application/json" });
    const slug = slugify(values.workflow || "eval");
    download(blob, `${obj.id}-${slug}.json`);
    toast("Downloaded eval JSON");
  });

  // ----------------------------------------------------------------------
  // Helpers
  // ----------------------------------------------------------------------
  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "untitled";
  }

  function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ----------------------------------------------------------------------
  // Boot
  // ----------------------------------------------------------------------
  initTheme();
  renderChecklist();
  route();
})();
