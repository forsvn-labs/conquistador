.PHONY: prepare build check test

prepare:
	python3 pack.py

build: prepare
	mkdir -p dist
	blood build conquistador.main -o dist/conquistador-mcp

test: prepare
	blood check
	blood lint src/*.blood
	blood test

check: test build
	python3 smoke.py
