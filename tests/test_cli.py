"""Smoke tests for the ai-startup CLI."""

from __future__ import annotations

import json
import sys
from pathlib import Path

# Make the package importable when running `python -m unittest` from the repo root.
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import unittest

from ai_startup.cli import main


class InitTests(unittest.TestCase):
    def test_init_creates_workspace(self):
        import tempfile

        with tempfile.TemporaryDirectory() as tmp:
            rc = main([
                "init",
                tmp,
                "--non-interactive",
                "--name", "Acme",
                "--one-liner", "AI clinical documentation for ER docs.",
                "--customer", "Emergency-medicine physicians",
                "--ten-x", "Charting time from 90min to 9min per shift.",
                "--why-now", "Foundation models can now follow clinical SOAP format.",
                "--force",
            ])
            self.assertEqual(rc, 0)
            root = Path(tmp)
            for name in [
                "README.md", "PRODUCT.md", "EVALS.md", "TEAM.md",
                "PILOT.md", "PRICING.md", "FLYWHEEL.md", "RISK.md",
                "DEMO.md", "CHECKLIST.md", ".ai-startup.json",
            ]:
                self.assertTrue((root / name).exists(), f"missing {name}")
            self.assertTrue((root / "evals").is_dir())
            self.assertTrue((root / "pilots").is_dir())
            self.assertTrue((root / "playbook" / "prompts").is_dir())

            ctx = json.loads((root / ".ai-startup.json").read_text())
            self.assertEqual(ctx["project_name"], "Acme")
            self.assertIn("ER docs", ctx["one_liner"])

            readme = (root / "README.md").read_text()
            self.assertIn("Acme", readme)
            self.assertIn("Emergency-medicine physicians", readme)


class EvalTests(unittest.TestCase):
    def test_eval_new_creates_file(self):
        import tempfile

        with tempfile.TemporaryDirectory() as tmp:
            main(["init", tmp, "--non-interactive", "--force"])
            rc = main(["eval", "new", "draft contract clause", "--path", tmp])
            self.assertEqual(rc, 0)
            files = list((Path(tmp) / "evals").glob("E001-*.json"))
            self.assertEqual(len(files), 1)
            data = json.loads(files[0].read_text())
            self.assertEqual(data["id"], "E001")
            self.assertEqual(data["workflow"], "draft contract clause")

    def test_eval_list(self):
        import tempfile

        with tempfile.TemporaryDirectory() as tmp:
            main(["init", tmp, "--non-interactive", "--force"])
            main(["eval", "new", "task A", "--path", tmp])
            main(["eval", "new", "task B", "--path", tmp])
            rc = main(["eval", "list", "--path", tmp])
            self.assertEqual(rc, 0)


class PilotTests(unittest.TestCase):
    def test_pilot_new(self):
        import tempfile

        with tempfile.TemporaryDirectory() as tmp:
            main(["init", tmp, "--non-interactive", "--force"])
            rc = main(["pilot", "new", "Acme Hospital", "--path", tmp])
            self.assertEqual(rc, 0)
            files = list((Path(tmp) / "pilots").glob("acme-hospital.md"))
            self.assertEqual(len(files), 1)
            self.assertIn("Acme Hospital", files[0].read_text())


class ChecklistTests(unittest.TestCase):
    def test_checklist_show(self):
        import io
        import tempfile
        from contextlib import redirect_stdout

        with tempfile.TemporaryDirectory() as tmp:
            main(["init", tmp, "--non-interactive", "--force"])
            buf = io.StringIO()
            with redirect_stdout(buf):
                rc = main(["checklist", "--path", tmp, "--show"])
            self.assertEqual(rc, 0)
            output = buf.getvalue()
            self.assertIn("complete", output)
            self.assertIn("10x value", output)


class NextTests(unittest.TestCase):
    def test_next_suggests_focus(self):
        import io
        import tempfile
        from contextlib import redirect_stdout

        with tempfile.TemporaryDirectory() as tmp:
            main(["init", tmp, "--non-interactive", "--force"])
            buf = io.StringIO()
            with redirect_stdout(buf):
                rc = main(["next", "--path", tmp])
            self.assertEqual(rc, 0)
            self.assertIn("Suggested focus", buf.getvalue())


if __name__ == "__main__":
    unittest.main()
