PREFIX ?= $(HOME)/.local

.PHONY: build test check package install

build:
	$(MAKE) -C blood build

test:
	$(MAKE) -C blood test

package: build
	python3 blood/release.py

install: package
	sh ./install.sh --from ./dist --prefix "$(PREFIX)"

check: test package
	cd blood && python3 smoke.py
	python3 tests/native.py -v
	python3 tests/distribution.py -v
