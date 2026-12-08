---
name: setup
description: "Use when OpsCanvas reports no daemon is set up on this machine, or when the practitioner asks to install or set up OpsCanvas or add repositories."
---

Set up OpsCanvas on this machine by running its setup command after confirming which
repository directories the practitioner wants OpsCanvas to scan.

1. Check which conventional dev-root directories exist on disk (`~/src`, `~/dev`, `~/code`,
   `~/Projects`, `~/workspace`, `~/repos`) and whether `opscanvas` is on `PATH`. If
   `opscanvas` is on `PATH`, the setup command is `opscanvas setup`; otherwise use the
   `npx @opscanvas/opscanvas@<version> setup` command from OpsCanvas's refusal (or
   `npx @opscanvas/opscanvas setup` if no versioned command was given).
2. Ask the practitioner which directories hold the repositories they want OpsCanvas to scan,
   listing any conventional directories you found on disk. Confirm their choice before
   running setup; they may also choose no directories.
3. Run the setup command in a shell: `<setup command> --repos <dir1> --repos <dir2> ...`
   for each confirmed directory, or plain `<setup command>` if the practitioner picked none.
   Never run setup with `sudo`.
4. After setup succeeds, call `status` to verify the daemon is answering. Report the
   repositories setup recorded and the browser app's Confirm URL (from `status`'s surface
   address), mention the `find_identity` skill if they need to approve cloud read
   credentials, and remind them to restart any newly registered harness if needed.
