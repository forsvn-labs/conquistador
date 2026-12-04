# Judge the requirements pilot

The judge chooses which draft they would use for each brief. The ballot has eight pairs each for
`position`, `copy` and `diagnose`. The result applies to the tested skill and model.
The launch workflow has a route test and does not appear on the ballot.

The completed [release comparison](../../docs/RFC-REQUIREMENTS-SKILLS.md#release-comparison) used delegated AI judgments. The commit below preserves both entries as tested.

## Cast and return the votes

1. Open the private `judge.html` in a browser. Read the brief and both drafts.
2. Choose **A**, **B** or **Tie**. Select **Tie** when both drafts serve the brief equally well.
   Use the arrow keys to revisit a pair. Record a reason when a distinction matters.
3. After all 24 choices, click **Export**. Return the downloaded verdict JSON privately to
   the operator. The operator already has the pack and the sealed key. Keep them closed until
   voting is complete.

To save each choice to disk instead, the operator can run the following from `evals/`.
Reopen the same session to resume. Tell the operator when all choices are saved.

```sh
npm run judge:serve -- --session "$SESSION" --open
```

## Prepare a private ballot

Use a private directory outside all Git worktrees. Set `PACK` to the pack folder and
`SESSION` to a new session folder. Keep the briefs, drafts, generation records, ballot,
verdicts and key private. Share only the ballot with the judge.

1. Create a [judging pack](../../evals/README.md#run-a-blind-judging-session) with two
   neutral arm identifiers. Freeze eight different briefs per skill before generation.
   Use a separate case directory for each brief. Give both arms the same facts and task.
2. Set `practice` in each `case.json` to `position`, `copy` or `diagnose`. For a sales
   page or letter, including an opening, also set `"mode": "sales"`. Include both ordinary
   copy and sales copy. A `brief.md` starts with `Task:`.
3. From `evals/`, pin a commit that contains the current and proposed entries. Generate
   both drafts independently with the same isolated model. Then seal all 24 pairs once.

```sh
PILOT_SHA=cc942fe8a1f65eb52c941eb9d256d82dd1cb92d4
npm run judge:generate -- --requirements-pilot --pack "$PACK" --commit "$PILOT_SHA"
npm run judge:prepare -- --pack "$PACK" --out "$SESSION" --reviewer hung
```

The baseline gets the current `ENTRY.md`. The candidate gets its `next/skills/<name>/SKILL.md`.
Both positioning and diagnosis arms get their matching doctrine. Sales copy gets the approved
sales references on both sides and the current complete copy method on the baseline side.
Other copy gets only its entry. Private generation records name the exact files, commit,
runner and prompt digests. For an alternative runner, use the isolation instructions in the
[eval guide](../../evals/README.md#run-a-blind-judging-session).

## Report a completed ballot

Run the following from `evals/`. Set `VERDICTS` to Hung's exported file. For a served
session, omit `--verdicts "$VERDICTS"` to use the saved choices.

```sh
npm run judge:report -- --requirements-pilot --pack "$PACK" --session "$SESSION" --verdicts "$VERDICTS"
```

The report verifies the sealed assignments and tallies each skill separately. All eight
choices are required. Candidate wins equal to or greater than baseline wins pass. A tie
adds no win to either side, so eight ties pass. The report counts any imported
`reject-both` choices separately. Eight rejected pairs fail. Record only the aggregate
human result in the promotion PR. A loss or an incomplete ballot keeps the current entry.
