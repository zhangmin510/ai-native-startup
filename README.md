# AI-Native Startup

The companion to **The Founder's Playbook: Building an AI-Native Startup** — a long-form article plus `ai-startup`, a CLI scaffolding tool that turns the playbook into working files inside your repo.

## Two things live here

1. **[The Founder's Playbook](./the-founders-playbook.md)** — the article (8 parts + checklist).
2. **`ai-startup`** — a Python CLI that scaffolds a workspace mirroring the playbook's structure: PRODUCT, EVALS, TEAM, PILOT, PRICING, FLYWHEEL, RISK, DEMO, and a stateful CHECKLIST.

---

## Quick start

```bash
# from this repo, no install needed
./bin/ai-startup init ../my-startup

# or install and use globally
pip install -e .
ai-startup init ../my-startup
```

This walks you through 5 questions (project name, one-liner, target customer, 10x claim, why now) and generates a workspace populated with templates that mirror the playbook.

## Commands

| Command | What it does |
|---|---|
| `ai-startup init <path>` | Scaffold a new workspace (interactive or `--non-interactive` with flags). |
| `ai-startup checklist` | Run the founder's health check; updates state in `CHECKLIST.md`. |
| `ai-startup checklist --show` | Print checklist state without prompting. |
| `ai-startup next` | Suggest what to focus on this week based on open checklist items. |
| `ai-startup eval new <workflow>` | Scaffold a new eval case file under `./evals/`. |
| `ai-startup eval list` | Show all evals defined in the workspace. |
| `ai-startup pilot new <customer>` | Scaffold a pilot plan under `./pilots/`. |

Run any command with `--help` for full flags.

## What a scaffolded workspace looks like

```
my-startup/
├── .ai-startup.json     # context captured at init
├── README.md            # project map
├── PRODUCT.md           # the wedge (Playbook Parts I–II)
├── EVALS.md             # how we know it works (Part III)
├── TEAM.md              # human/AI boundary (Part IV)
├── PILOT.md             # pilot plan template (Part V)
├── PRICING.md           # pricing worksheet (Part V)
├── FLYWHEEL.md          # data flywheel design (Part VI)
├── RISK.md              # risk register (Part VII)
├── DEMO.md              # 10-minute demo script (Part V)
├── CHECKLIST.md         # founder's health check (Part VIII)
├── evals/               # one JSON file per eval
├── pilots/              # one MD file per customer pilot
└── playbook/            # shared prompts and workflows
    ├── prompts/
    └── workflows/
```

## Try it without installing

```bash
make demo     # creates a fully populated .demo-workspace/
make test     # runs the smoke tests
```

## Development

```bash
make install   # pip install -e .
make test      # python -m unittest tests.test_cli
make clean
```

Pure standard library — no runtime dependencies. Python ≥ 3.9.

## License

See [LICENSE](./LICENSE).
