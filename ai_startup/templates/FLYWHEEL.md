# Data Flywheel — {project_name}

*Maps to Playbook Part VI. Without a flywheel, you are a wrapper.*

## The Flywheel

```
       more customers
            │
            ▼
       more usage data
            │
            ▼
    better model performance
            │
            ▼
    better product outcomes
            │
            ▼
       more customers  ← (loops back)
```

## Our Specific Loop

Fill this in for your product:

1. **Acquisition signal we capture:** _What data each new customer brings_
2. **In-product signal we capture:** _Edits, approvals, rejections, corrections_
3. **How that signal improves the model:** _Fine-tuning / RAG / evals / prompting_
4. **How the improved model wins more customers:** _Lower latency / higher quality / new capability_

## Instrumentation Checklist

Without instrumentation, the flywheel does not spin.

- [ ] Every AI output is logged with input, output, model, and prompt version.
- [ ] Every user correction / edit is captured and linked back to the output.
- [ ] Every approval / rejection is a labeled training signal.
- [ ] Privacy review complete — we have rights to use this data for model improvement.

## Defensibility Layers

Stack them. Each one alone is fragile; combined they compound.

| Layer | Status | Notes |
|---|---|---|
| Workflow integration | ☐ Building / ☐ Done | _Where are we embedded in their daily work?_ |
| Proprietary data | ☐ Building / ☐ Done | _What data do we have that competitors don't?_ |
| Customer relationships | ☐ Building / ☐ Done | _Who knows our customers as well as we do?_ |
| Brand and trust | ☐ Building / ☐ Done | _Are we the trusted name in our vertical?_ |

## The Model-Independence Test

Foundation models will be 10x better in 18 months. Ask yourself:

> If GPT-N+1 launches tomorrow and is free, does our business get stronger or weaker?

If weaker, you are a wrapper. Move workflow integration, data, and relationships up the priority list.

---

_Last reviewed: {founded_date}_
