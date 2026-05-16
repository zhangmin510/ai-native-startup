# Risk Register — {project_name}

*Maps to Playbook Part VII. Surface risks early; they only get more expensive.*

## Top Existential Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|
| Demo-reality gap (works in demo, breaks in production) | | | Eval suite, 10-real-user gauntlet before raise | |
| Model dependency (single provider lock-in) | | | Abstracted model layer, second provider tested | |
| Compliance / regulation blocks adoption | | | Domain advisor on-call before code is written | |
| Foundation model commoditizes our wedge | | | Workflow + data + relationships moat | |
| Wrong metric — optimizing demo, not retention | | | Track acceptance-without-edit rate, not CSAT | |

## Compliance Map

Identify which apply to your target customers and your data:

- [ ] **GDPR / data residency** — EU customer data must stay in-region.
- [ ] **HIPAA** — PHI in scope; BAAs required with all model providers.
- [ ] **SOC 2** — Required for most enterprise procurement.
- [ ] **ISO 27001** — International enterprise / regulated industries.
- [ ] **FedRAMP** — US government.
- [ ] **Industry-specific** — _e.g. PCI for payments, FINRA for finance, FDA for medical_

Each checked item needs a named owner and a target completion date.

## Security Posture

- [ ] Customer data is never used to train foundation models without explicit opt-in.
- [ ] All LLM provider calls go through an abstraction we control.
- [ ] PII is redacted before being sent to model providers where possible.
- [ ] Audit logs of every AI action a customer takes are retained per their policy.
- [ ] We have a documented incident response plan for an AI-driven failure.

## Reputational / Trust Risks

- [ ] Failure modes are communicated to users gracefully ("the AI was unsure here").
- [ ] We do not over-claim ("AI" not "AGI"; "assists" not "replaces" where appropriate).
- [ ] We have a public commitment on data use, model use, and human oversight.

---

_Last reviewed: {founded_date}_
