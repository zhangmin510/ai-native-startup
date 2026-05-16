.PHONY: help test demo install clean

PY ?= python3

help:
	@echo "make test     - run smoke tests"
	@echo "make demo     - scaffold a demo workspace in ./.demo-workspace"
	@echo "make install  - pip install in editable mode"
	@echo "make clean    - remove generated workspaces"

test:
	$(PY) -m unittest tests.test_cli -v

demo:
	rm -rf .demo-workspace
	$(PY) -m ai_startup init .demo-workspace --non-interactive \
		--name "DemoCo" \
		--one-liner "AI clinical documentation for emergency medicine." \
		--customer "ER physicians at mid-sized hospitals" \
		--ten-x "Charting time per shift: 90min -> 9min."
	$(PY) -m ai_startup eval new "draft SOAP note" --path .demo-workspace
	$(PY) -m ai_startup eval new "extract chief complaint" --path .demo-workspace
	$(PY) -m ai_startup pilot new "St. Mary's Hospital" --path .demo-workspace
	@echo
	@echo "Demo workspace created at .demo-workspace/"
	@$(PY) -m ai_startup eval list --path .demo-workspace
	@echo
	@$(PY) -m ai_startup next --path .demo-workspace

install:
	$(PY) -m pip install -e .

clean:
	rm -rf .demo-workspace build dist *.egg-info **/__pycache__
