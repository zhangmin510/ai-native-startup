# Evals — {project_name}

*Maps to Playbook Part III. Evals come before features.*

## Why Evals First

Every prompt change, model swap, or pipeline refactor must pass the eval suite before it ships. Without evals you are flying blind; with them you can upgrade foundation models, refactor aggressively, and ship daily.

## Eval Inventory

| ID | Workflow | Type | Pass criterion | Owner |
|---|---|---|---|---|
| E001 | _e.g. Draft contract clause_ | Rubric (LLM-judged) | Score ≥ 4/5 on 20 cases | |
| E002 | _e.g. Extract invoice fields_ | Exact match | ≥ 95% field accuracy | |
| E003 | | | | |

Goal cadence: **20–30 hand-curated evals at launch, 100+ within 6 months.**

## Eval Pipeline

```
hand-curated cases  →  run against model  →  score (exact/rubric/judge)
                                          →  store result in evals/runs/
                                          →  fail CI if regression > N%
```

## Eval Types

- **Exact match** — Use for structured outputs (JSON fields, classifications).
- **Rubric** — Use for generative outputs. Define a 1–5 scale with clear anchors.
- **LLM-as-judge** — Use for scale. Always anchor with a human-labeled gold set.
- **Behavioral** — Test for refusals, safety, and edge cases.

## Running Evals

```bash
# Add a new eval case
ai-startup eval new "<workflow>"

# List existing evals
ai-startup eval list

# Run the full suite (project-specific implementation goes in scripts/run_evals.py)
make evals
```

## Regression Policy

- Every PR runs the eval suite.
- A drop > 2% on any eval blocks merge.
- A drop > 5% triggers a model/prompt rollback.

---

_Last reviewed: {founded_date}_
