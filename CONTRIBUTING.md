# Develop Conquistador

Use a Git checkout, Blood 0.0.19, Python 3, Make, and Git. From the root,
run `make check`. For local hooks, set `git config core.hooksPath .githooks`.

- `make build` builds the executable in `blood/dist`.
- `make test` checks types, lints the Blood sources, and runs Blood tests.
- `make package` writes a platform binary and SHA-256 file in `dist`.
- `make check` also exercises stdio, workflow steps, ranking and receipts.
  It installs into a temporary prefix and checks that a corrupt update fails.
- `make install` installs into `$HOME/.local/bin`. Override `PREFIX` as needed.

Edit the [Blood sources](blood/src/), [tool definitions](blood/policy.json),
and [method library](skills/conquistador/). Add new library files to Git
before building. The [packer](blood/pack.py) uses tracked paths, checks
declared copies and workflow references, and builds the embedded archive.
Never put private notes in the library. Use local playbook directories.

The ranking and rubric fixtures in [tests](tests/) preserve reference behavior
from the pre-migration implementation. Review intentional changes to those
expectations. Keep tests independent of any previous runtime or personal notes.

## Release

Use [the version guide](VERSIONS.md). Test each platform artifact and
review the [migration notes](MIGRATION.md) before publishing. A tag starts
a draft build. Publication requires a separate release decision.
