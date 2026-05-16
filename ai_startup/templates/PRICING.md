# Pricing Model — {project_name}

*Maps to Playbook Part V. Pricing is a product decision, not a finance decision.*

## Value Hypothesis

> Customers will pay us a fraction of the value we deliver.

| | Value |
|---|---|
| Value delivered per customer per year (estimate) | _$_ |
| Our take rate (typical: 10–30%) | _%_ |
| Target ACV | _$_ |

## Pricing Model Choice

Pick one. Be deliberate.

### Option A — Outcome-based
- Charge per outcome delivered (doc processed, hour saved, lead qualified).
- ✅ Aligns incentives with customer success.
- ⚠️ Requires instrumentation to measure outcomes credibly.

### Option B — Consumption-based
- Charge per usage unit (API calls, tokens, tasks).
- ✅ Low friction to start; scales naturally with growth.
- ⚠️ Unpredictable bills can scare procurement.

### Option C — Value-tiered seats
- Seat pricing with tiers defined by AI capability unlocked.
- ✅ Familiar to enterprise buyers; predictable.
- ⚠️ Disconnected from actual value delivered.

### Option D — Hybrid (platform fee + consumption)
- Platform fee = predictable floor; consumption = capture upside.
- ✅ Best of both for many AI-native products.
- ⚠️ More complex to explain.

**Our choice:** _Option ___ because ____.

## Unit Economics Sanity Check

| Per-customer cost | $ / month |
|---|---|
| LLM cost per typical user | |
| Vector DB / retrieval | |
| Human review (if any) | |
| Infrastructure | |
| Support | |
| **Total COGS** | |
| **Revenue** | |
| **Gross margin** | _Target ≥ 70%_ |

If gross margin < 60%, do not scale yet. Profile your LLM calls. Tier your models. Cache aggressively. Reduce human review.

## Levers When Margins Are Thin

- [ ] Prompt compression (fewer tokens, same result)
- [ ] Cache repeated / similar queries
- [ ] Model tiering (cheap model for easy tasks)
- [ ] Fine-tune a smaller model on your domain
- [ ] Reduce human-in-the-loop ratio with confidence thresholds

---

_Last reviewed: {founded_date}_
