# Team & Culture — {project_name}

*Maps to Playbook Part IV.*

## The AI-Native Hire Filter

Every hire must pass these filters before a yes:

- [ ] **AI fluency** — They already use AI to extend their own work. Show me your three favorite prompts.
- [ ] **Comfort with ambiguity** — They are energized, not frustrated, by probabilistic systems.
- [ ] **Experimental mindset** — They ship and measure; they kill ideas without ego.
- [ ] **Domain expertise** — At least one of: deep knowledge of our customer's world.

## Human ↔ AI Boundary

For each function, define explicitly what AI owns vs. what humans own.

| Function | AI owns | Human owns |
|---|---|---|
| Engineering | Boilerplate, tests, docs, first-pass review | Architecture, judgment calls, code review of critical paths |
| Sales | Personalization, follow-ups, CRM hygiene | Trust-building, complex negotiation, exec relationships |
| Marketing | Content drafts, A/B variants, SEO | Brand voice, strategy, narrative |
| Support | Tier-1 responses, classification, summaries | Escalations, relationships, root-cause work |
| Finance | Reporting, variance, reconciliation | Capital strategy, scenarios |
| Legal | First-pass review, redlines, research | Judgment calls, relationships, risk acceptance |

Revisit this table quarterly. The boundary moves as trust in AI systems grows.

## Shared AI Playbook

Curated workflows live in `./playbook/`:

```
playbook/
  prompts/       # battle-tested prompts shared across the team
  workflows/     # multi-step recipes (e.g., onboard-a-customer.md)
  models/        # which model for which task and why
```

Anyone who finds a 30-minute time-saver is expected to add it to the playbook.

## Cadence

| Ritual | When | Who |
|---|---|---|
| AI office hours | Weekly, 1 hour | All hands, optional |
| AI demo day | Monthly, 1 hour | All hands, required |
| Boundary review | Quarterly | Leadership |
| Eval review | Weekly | Engineering + product |

## Failure Culture

When the AI is wrong, the postmortem is blameless and product-focused:

1. What did the AI produce?
2. What should it have produced?
3. What signal can we capture to prevent this class of failure?
4. Which eval would have caught it?

---

_Last reviewed: {founded_date}_
