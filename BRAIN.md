# Brain

Knowledge home: Google Drive, project key `forsvn/conquistador` · Confirmed: not yet (access verification date not recorded)

Visibility: public

## Where knowledge lives

| Knowledge | Home | Access |
| --- | --- | --- |
| Business records, handoffs, research, private planning, and discussions | Google Drive, resolved through the owner's private registry | Authorized private lookup |
| Brand originals, approved logo exports, launch media, and review captures | Same Drive project and its navigation map | Authorized private lookup |
| Product requirements and code-dependent documentation | `docs/`, including `docs/PRODUCT-CONTRACT.md` | Git |
| Code, build configuration, required runtime assets, and licenses | This repository | Git |
| Work tracking | [PROGRESS.md](PROGRESS.md) | Git |

## Retrieve

1. Resolve `forsvn/conquistador` through the authorized private project registry
   in the personal tools repository. There, run `python3 drive_projects.py forsvn/conquistador`.
2. If the mount is unavailable, run `python3 drive_projects.py forsvn/conquistador --drive-url`
   and open the folder in an existing session for the approved personal Drive account.
   If that session is unavailable, report the access blocker. Open `OPEN THIS.md`
   in the project folder to find the original.
3. Open the original. A summary or a locator is not proof of access or content.

## Save

- Keep personal wedding and customer data out of marketing assets.
- Keep one editable original. Link rather than duplicate it.
- Store rich knowledge and originals in Drive. Git holds the source material
  and documentation listed above.
- Keep private folder IDs, local paths, account details, discussions, and
  credentials out of public source. Record access blockers in the authorized
  private work record.

## Key decisions

- 2026-10-23: Four root records adopted in [PR #85](https://github.com/forsvn-labs/conquistador/pull/85).
  The detailed behavior requirements live in `docs/PRODUCT-CONTRACT.md`.

## Access rules

- Account and scope: use only the scope approved in the private lookup.
  This public record grants no account access.
- Approved route: the existing private registry and its Drive resolver.
- Verify the destination and access before use. No access verification date,
  pending move, or write hold was recorded in the previous BRAIN.
- External writes retain the approval gates in [PROGRESS.md](PROGRESS.md).

## Access problems

- If access is missing, report it and request the project folder from its owner.
- Do not switch accounts or providers, change sharing, credentials, or settings
  to make a locator work. Continue work that does not need that access.
- If an item moved, find its original through the authorized map before updating a pointer.

## Open questions

- When was project-specific Drive access last verified? Resolve privately with Hung.

## Project records

- [VISION.md](VISION.md): direction and decisions.
- [PROGRESS.md](PROGRESS.md): current work, evidence and next steps.
- [ANATOMY.md](ANATOMY.md): code, stack and checks.
- [DESIGN.md](DESIGN.md): design guidance; [README.md](README.md): setup; [CHANGELOG.md](CHANGELOG.md): verified shipped changes.
