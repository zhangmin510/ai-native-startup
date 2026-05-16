# AI-Native Startup

The companion to **The Founder's Playbook: Building an AI-Native Startup** — a long-form article plus `ai-startup`, a CLI scaffolding tool that turns the playbook into working files inside your repo.

## Three things live here

1. **[The Founder's Playbook](./the-founders-playbook.md)** — the article (8 parts + checklist).
2. **`ai-startup`** — a Python CLI that scaffolds a workspace mirroring the playbook's structure: PRODUCT, EVALS, TEAM, PILOT, PRICING, FLYWHEEL, RISK, DEMO, and a stateful CHECKLIST.
3. **`web/`** — an interactive single-page website: read the playbook in-browser, run the checklist with persistent state, generate a workspace ZIP, and scaffold eval JSON files. No build step. Run `make web` and open <http://localhost:8000>.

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
make demo      # creates a fully populated .demo-workspace/
make test      # runs the CLI smoke tests
make web       # serves the interactive site on localhost:8000
make web-test  # runs template smoke tests for the website
```

## The interactive website

`make web` boots a static-file server. Open <http://localhost:8000> and you get:

- **Read** — the playbook with a sticky table of contents that highlights as you scroll.
- **Checklist** — the 16-item founder's health check. Toggling persists to `localStorage`; a progress bar and per-section counts update live.
- **Scaffold** — answer 5 questions, preview every generated file in tabs, download a real ZIP of your workspace (mirrors what the CLI produces).
- **Evals** — generate eval JSON files inline (rubric / exact / behavioral) and download them.

Light / dark theme is one click in the topbar; the choice persists. No build step, no framework, no runtime dependencies beyond the two CDN scripts (`marked` for markdown, `jszip` for ZIPs).

## Development

```bash
make install   # pip install -e .
make test      # python -m unittest tests.test_cli
make clean
```

Pure standard library — no runtime dependencies. Python ≥ 3.9.

## License

See [LICENSE](./LICENSE).
