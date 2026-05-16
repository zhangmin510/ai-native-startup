// Workspace templates — mirror ai_startup/templates/*.md
// Placeholders: {project_name} {one_liner} {target_customer}
//               {ten_x_value} {why_now} {founded_date}

window.WORKSPACE_TEMPLATES = {
  "README.md": `# {project_name}

> {one_liner}

An AI-native startup, scaffolded with the [Founder's Playbook](https://github.com/zhangmin510/ai-native-startup).

## The 10x Value

**Who:** {target_customer}

**What changes:** {ten_x_value}

**Why now:** {why_now}

## Workspace Map

| File | What it answers |
|---|---|
| [PRODUCT.md](./PRODUCT.md) | What are we building and for whom? (Parts I–II) |
| [EVALS.md](./EVALS.md) | How do we know it works? (Part III) |
| [TEAM.md](./TEAM.md) | Who does what, human vs. AI? (Part IV) |
| [PILOT.md](./PILOT.md) | How do we run a customer pilot? (Part V) |
| [PRICING.md](./PRICING.md) | How do we price? (Part V) |
| [FLYWHEEL.md](./FLYWHEEL.md) | What compounds over time? (Part VI) |
| [RISK.md](./RISK.md) | What could kill us? (Part VII) |
| [DEMO.md](./DEMO.md) | How do we show value in 10 minutes? (Part V) |
| [CHECKLIST.md](./CHECKLIST.md) | Are we on track? (Part VIII) |

## Founded

{founded_date}
`,

  "PRODUCT.md": `# Product Definition — {project_name}

*Maps to Parts I (Mindset) and II (Finding Your Wedge).*

## One-Sentence Pitch

> {one_liner}

If you cannot say it in one sentence, you do not yet know what you are building.

## Target Customer

- **Who:** {target_customer}
- **Their job-to-be-done:** _Describe the outcome they hire your product to achieve._
- **What they use today:** _Status quo — tools, workflows, workarounds._
- **Why the status quo fails them:** _Specific frustrations in their words._

## The 10x Claim

> {ten_x_value}

| Dimension | Status quo | With us | Ratio |
|---|---|---|---|
| Time-to-outcome | | | |
| Cost-per-task | | | |
| Quality / accuracy | | | |
| Reach (who can do it) | | | |

If you cannot fill at least one row with a defensible 10x ratio, the wedge is not sharp enough.

## Problem Profile Check

- [ ] **Data richness** — There is a corpus we can leverage.
- [ ] **Cognitive labor intensity** — The work today consumes expensive, scarce judgment.
- [ ] **Partial automation tolerance** — Customers accept human-in-the-loop.

## Why Now

{why_now}

## What We Are NOT Building

- _e.g., We are not building a general-purpose AI writing tool._
- _e.g., We are not selling to consumers in v1._

---

_Last reviewed: {founded_date}_
`,

  "EVALS.md": `# Evals — {project_name}

*Maps to Part III. Evals come before features.*

## Why Evals First

Every prompt change, model swap, or pipeline refactor must pass the eval suite before it ships.

## Eval Inventory

| ID | Workflow | Type | Pass criterion | Owner |
|---|---|---|---|---|
| E001 | _e.g. Draft contract clause_ | Rubric (LLM-judged) | Score ≥ 4/5 on 20 cases | |
| E002 | | | | |

Goal cadence: **20–30 hand-curated evals at launch, 100+ within 6 months.**

## Eval Types

- **Exact match** — Use for structured outputs (JSON fields, classifications).
- **Rubric** — Use for generative outputs. Define a 1–5 scale with clear anchors.
- **LLM-as-judge** — Use for scale. Always anchor with a human-labeled gold set.
- **Behavioral** — Test for refusals, safety, and edge cases.

## Regression Policy

- Every PR runs the eval suite.
- A drop > 2% on any eval blocks merge.
- A drop > 5% triggers a model/prompt rollback.

---

_Last reviewed: {founded_date}_
`,

  "TEAM.md": `# Team & Culture — {project_name}

*Maps to Part IV.*

## The AI-Native Hire Filter

- [ ] **AI fluency** — Already uses AI to extend their own work.
- [ ] **Comfort with ambiguity** — Energized, not frustrated, by probabilistic systems.
- [ ] **Experimental mindset** — Ships, measures, kills ideas without ego.
- [ ] **Domain expertise** — Deep knowledge of our customer's world.

## Human ↔ AI Boundary

| Function | AI owns | Human owns |
|---|---|---|
| Engineering | Boilerplate, tests, docs | Architecture, critical-path review |
| Sales | Personalization, follow-ups | Trust, complex negotiation |
| Marketing | Drafts, variants, SEO | Brand voice, strategy |
| Support | Tier-1 responses | Escalations, relationships |
| Finance | Reporting, reconciliation | Capital strategy |
| Legal | First-pass redlines | Judgment calls, risk acceptance |

Revisit this table quarterly. The boundary moves as trust in AI grows.

## Cadence

| Ritual | When |
|---|---|
| AI office hours | Weekly, 1 hour |
| AI demo day | Monthly, 1 hour |
| Boundary review | Quarterly |
| Eval review | Weekly |

---

_Last reviewed: {founded_date}_
`,

  "PILOT.md": `# Pilot Plan — {project_name}

*Maps to Part V. Copy this file into ./pilots/<customer>.md for each pilot.*

## Customer

- **Name:** _Customer org_
- **Champion:** _Name, title, email_
- **Economic buyer:** _Name, title_
- **Why they leaned in:** _The frustration with status quo they articulated_

## Success Metrics — Agreed Upfront

| Metric | Baseline | Target | Source |
|---|---|---|---|
| _e.g. Time per task_ | _3h_ | _≤ 30min_ | _Customer's tracker_ |
| _e.g. Quality score_ | _-_ | _≥ 4/5_ | _Sample audit_ |
| _e.g. Adoption_ | _0_ | _≥ 8/10 weekly active_ | _Our analytics_ |

## Timeline

| Week | Milestone |
|---|---|
| 0 | Kickoff, data access, success metrics signed |
| 1 | Onboarding, baseline measurement |
| 2–5 | Active use, weekly check-ins |
| 6 | Measurement, retrospective |
| 7 | Conversion conversation |

## Conversion Path

- **Pilot price:** _$X / free / discounted_
- **Paid terms:** _Annual / multi-year_
- **Decision date:** _End of week 6_
- **Reference rights:** _Named case study?_

---

_Created: {founded_date}_
`,

  "PRICING.md": `# Pricing Model — {project_name}

*Maps to Part V.*

## Value Hypothesis

> Customers will pay us a fraction of the value we deliver.

| | Value |
|---|---|
| Value delivered per customer per year | _$_ |
| Our take rate (10–30%) | _%_ |
| Target ACV | _$_ |

## Pricing Model Choice

- ☐ **Outcome-based** — per outcome delivered. Aligns incentives; needs instrumentation.
- ☐ **Consumption-based** — per usage unit. Low friction; unpredictable bills.
- ☐ **Value-tiered seats** — seat × capability tier. Familiar; disconnected from value.
- ☐ **Hybrid** — platform fee + consumption. Best of both, more complex.

**Our choice:** _______ because _______.

## Unit Economics Sanity Check

| Per-customer cost / month | $ |
|---|---|
| LLM cost | |
| Vector DB / retrieval | |
| Human review (if any) | |
| Infra | |
| Support | |
| **Total COGS** | |
| **Revenue** | |
| **Gross margin** | _Target ≥ 70%_ |

## Levers When Margins Are Thin

- [ ] Prompt compression
- [ ] Cache repeated queries
- [ ] Model tiering
- [ ] Fine-tune smaller model
- [ ] Lower human-in-the-loop ratio

---

_Last reviewed: {founded_date}_
`,

  "FLYWHEEL.md": `# Data Flywheel — {project_name}

*Maps to Part VI. Without a flywheel, you are a wrapper.*

## The Flywheel

\`\`\`
more customers → more usage data → better models → better outcomes → more customers
\`\`\`

## Our Specific Loop

1. **Acquisition signal:** _What data each new customer brings_
2. **In-product signal:** _Edits, approvals, rejections, corrections_
3. **How it improves the model:** _Fine-tuning / RAG / evals / prompting_
4. **How it wins more customers:** _Latency / quality / new capability_

## Instrumentation Checklist

- [ ] Every AI output logged with input, output, model, prompt version.
- [ ] Every user correction captured and linked to the output.
- [ ] Every approval / rejection is a labeled training signal.
- [ ] Privacy review complete — rights to use the data.

## Defensibility Layers

| Layer | Status |
|---|---|
| Workflow integration | ☐ Building / ☐ Done |
| Proprietary data | ☐ Building / ☐ Done |
| Customer relationships | ☐ Building / ☐ Done |
| Brand and trust | ☐ Building / ☐ Done |

## The Model-Independence Test

> If GPT-N+1 launches tomorrow and is free, does our business get stronger or weaker?

If weaker, you are a wrapper. Move workflow integration, data, and relationships up the priority list.

---

_Last reviewed: {founded_date}_
`,

  "RISK.md": `# Risk Register — {project_name}

*Maps to Part VII.*

## Top Existential Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|
| Demo-reality gap | | | Eval suite, 10-real-user gauntlet | |
| Model dependency | | | Abstracted layer, second provider tested | |
| Compliance blocks adoption | | | Domain advisor on-call from day 0 | |
| Foundation model commoditizes wedge | | | Workflow + data + relationships moat | |
| Optimizing demo, not retention | | | Track acceptance-without-edit rate | |

## Compliance Map

- [ ] **GDPR / data residency**
- [ ] **HIPAA** — BAAs with all model providers
- [ ] **SOC 2** — Required for enterprise procurement
- [ ] **ISO 27001**
- [ ] **FedRAMP** — US government
- [ ] **Industry-specific** — PCI / FINRA / FDA

## Security Posture

- [ ] Customer data never used to train without opt-in.
- [ ] All LLM calls go through an abstraction we control.
- [ ] PII redacted before being sent to model providers where possible.
- [ ] Audit logs of every AI action retained per customer policy.
- [ ] Documented incident response plan for AI-driven failures.

---

_Last reviewed: {founded_date}_
`,

  "DEMO.md": `# Demo Script — {project_name}

*Maps to Part V. The deck does not sell. The demo does.*

## The 10-Minute Target

A prospect must feel the 10x value inside the first 10 minutes.

## Pre-Demo Checklist

- [ ] Demo environment loads in < 5 seconds.
- [ ] Data in the demo looks like the prospect's world.
- [ ] Failure modes practiced.
- [ ] Screen-shared this flow without errors at least 5 times.

## The Script

### Minute 0–1: The frustration
> "Tell me how your team does [workflow] today."
Listen. Mirror back the pain in their words.

### Minute 1–3: The 10x moment
One workflow. End-to-end. Input → AI output → human-approved result. No architecture talk.

### Minute 3–6: A second proof
Different example, ideally one they suggest live.

### Minute 6–8: Human-in-the-loop
Show review, correction, override. Trust and control.

### Minute 8–10: Life in 30 days
Concrete next step: pilot kickoff date.

## What NOT to Show

- ❌ Settings, admin panels, model dropdowns.
- ❌ "Coming soon" features.
- ❌ Architecture diagrams.
- ❌ Competitor comparisons.

## After

- [ ] Personalized recap within 2 hours.
- [ ] Attach the live-produced artifact.
- [ ] Concrete next step with a date.

---

_Last reviewed: {founded_date}_
`,

  "CHECKLIST.md": `# Founder's Checklist — {project_name}

*Maps to Part VIII. Run monthly in early days, quarterly later.*

## Vision and Strategy

- [ ] Can you articulate the specific 10x value you deliver in one sentence?
- [ ] Do you have a clear thesis for how you will be defensible in 3 years when the models are better?
- [ ] Have you identified the data flywheel that will compound your advantage?

## Product and Technology

- [ ] Do you have an eval suite that you run before every significant change?
- [ ] Have you profiled your LLM costs at scale and validated your unit economics?
- [ ] Is your model layer abstracted so you can swap providers?
- [ ] Have you designed explicit human-in-the-loop stages for your core workflow?

## Go-to-Market

- [ ] Can you get a new prospect to feel the 10x value in under 10 minutes?
- [ ] Do your pilots have defined success metrics agreed upfront?
- [ ] Are you tracking outcome metrics (value delivered) in addition to usage metrics?

## Team and Culture

- [ ] Is every team member actively using AI to extend their own capabilities?
- [ ] Do you have a shared library of AI workflows and prompts?
- [ ] Are you investing structured time in AI upskilling, not just aspiring to?

## Risk and Compliance

- [ ] Have you identified the regulatory requirements that apply to your target market?
- [ ] Do you have a data privacy and security posture appropriate for your customers?
- [ ] Have you stress-tested your product for failure modes and how they are communicated?

---

_Last reviewed: {founded_date}_
`,
};

// In-app checklist content (UI source of truth, mirrors CHECKLIST.md sections)
window.CHECKLIST_DATA = [
  {
    name: "Vision and Strategy",
    items: [
      "Can you articulate the specific 10x value you deliver in one sentence?",
      "Do you have a clear thesis for how you will be defensible in 3 years when the models are better?",
      "Have you identified the data flywheel that will compound your advantage?",
    ],
  },
  {
    name: "Product and Technology",
    items: [
      "Do you have an eval suite that you run before every significant change?",
      "Have you profiled your LLM costs at scale and validated your unit economics?",
      "Is your model layer abstracted so you can swap providers?",
      "Have you designed explicit human-in-the-loop stages for your core workflow?",
    ],
  },
  {
    name: "Go-to-Market",
    items: [
      "Can you get a new prospect to feel the 10x value in under 10 minutes?",
      "Do your pilots have defined success metrics agreed upfront?",
      "Are you tracking outcome metrics (value delivered) in addition to usage metrics?",
    ],
  },
  {
    name: "Team and Culture",
    items: [
      "Is every team member actively using AI to extend their own capabilities?",
      "Do you have a shared library of AI workflows and prompts?",
      "Are you investing structured time in AI upskilling, not just aspiring to?",
    ],
  },
  {
    name: "Risk and Compliance",
    items: [
      "Have you identified the regulatory requirements that apply to your target market?",
      "Do you have a data privacy and security posture appropriate for your customers?",
      "Have you stress-tested your product for failure modes and how they are communicated?",
    ],
  },
];
