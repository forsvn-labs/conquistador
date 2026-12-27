# Review a draft

## Check Markdown locally

Run `conquistador review launch-email.md` to see [copy check](CHECK.md) findings.
Use `--json` for the file path, findings, approval state and next step. The command
reads one `.md` or `.markdown` file. It installs nothing, starts no server and
leaves the draft and any earlier review data untouched.

| Exit code | Meaning |
| --- | --- |
| 0 | No blocking findings. You may see advisory notes. |
| 2 | The checker found errors or warnings, or the command syntax is invalid. |
| 1 | The file could not be checked. Check the path, size and ignore settings. |

Show the exact draft and findings to a person in your agent or editor. Ask them to
accept it, request changes or decline it. Check the file again after each edit and
ask for a new decision. The CLI always reports `approval: pending`. It cannot record
a decision or infer one from earlier reviews.

**Upgrading from a version that used Proof?** Export edits from any open review
before you stop the old editor. Keep your original files and private project data
in `.conquistador/review/`. The new command does not open, migrate or delete that
data. Markdown has no session to poll, sync or end. On older versions, run
`conquistador check launch-email.md` and review the draft in your editor.

## Annotate HTML with Lavish

```sh
conquistador review kit
conquistador review kit social-posts social-posts.html
conquistador review social-posts.html
conquistador review poll social-posts.html
conquistador review sync social-posts.html
conquistador review end social-posts.html
```

Fill in the copied template before you open it. Keep the poll in the foreground
while you wait for comments. Edit the source file to apply a change. Lavish reloads
it automatically. The `sync` command confirms that behavior.

Review runs `lavish-axi@0.1.80` through `bunx`, or `npm exec` when Bun is absent.
It sets `LAVISH_AXI_TELEMETRY=0` and `LAVISH_AXI_HOST=127.0.0.1` and gives each
session its own state directory and free port. For a remote agent host, use
`--no-open` and an authorized private tunnel to the printed URL. Never use hosted sharing.

## Keep decisions separate

Comments request revisions. Ask before each send, publication or spend, even if a
person accepted the draft. Saving a lesson needs [separate approval](LEARNING.md).
