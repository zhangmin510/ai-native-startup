// Quick smoke test for the website's templates + checklist data.
// Run: node web/smoke.js   (or `make web-test`)

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname);
global.window = {};
// eslint-disable-next-line no-eval
eval(fs.readFileSync(path.join(ROOT, "templates.js"), "utf8"));

let failed = 0;
function check(name, cond, detail = "") {
  if (cond) {
    console.log(`  ok    ${name}`);
  } else {
    console.error(`  FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
    failed++;
  }
}

const REQUIRED = [
  "README.md", "PRODUCT.md", "EVALS.md", "TEAM.md",
  "PILOT.md", "PRICING.md", "FLYWHEEL.md", "RISK.md",
  "DEMO.md", "CHECKLIST.md",
];

console.log("Templates:");
for (const f of REQUIRED) check(`has ${f}`, typeof window.WORKSPACE_TEMPLATES[f] === "string" && window.WORKSPACE_TEMPLATES[f].length > 0);

console.log("\nChecklist:");
const data = window.CHECKLIST_DATA;
check("is array", Array.isArray(data));
check("5 sections", data.length === 5);
const total = data.reduce((s, sec) => s + sec.items.length, 0);
check("16 items total", total === 16, `got ${total}`);

console.log("\nRender smoke test:");
const values = {
  project_name: "Acme",
  one_liner: "AI for X",
  target_customer: "Engineers",
  ten_x_value: "10x faster",
  why_now: "Models got good",
  founded_date: "2026-05-16",
};
let rendered = window.WORKSPACE_TEMPLATES["README.md"];
for (const [k, v] of Object.entries(values)) rendered = rendered.split(`{${k}}`).join(v);
const leftover = rendered.match(/\{[a-z_]+\}/g);
check("no unreplaced placeholders in README", !leftover, leftover && leftover.join(","));
check("contains project name", rendered.includes("Acme"));
check("contains 10x claim", rendered.includes("10x faster"));

console.log(`\n${failed === 0 ? "All checks passed." : failed + " check(s) failed."}`);
process.exit(failed === 0 ? 0 : 1);
