# Install and uninstall OpsCanvas Operator

OpsCanvas Operator is a findings evaluation, planning, and verification engine that runs on your
computer as an MCP server and connects to the AI coding tools you already use. This guide covers
installation, setup, upgrades, troubleshooting, and complete removal on macOS, Linux, and Windows.

## What you need

- **Node 22.13 or newer and npm.** npm installs and removes the package. Node runs the small
  `opscanvas` launcher, and when OpsCanvas is installed as a Claude Code plugin, Claude Code starts
  OpsCanvas through Node in every session.
- **No Bun installation.** The OpsCanvas daemon and MCP server are compiled binaries containing
  their own runtime.
- **A supported computer:**
  - macOS on Apple silicon or Intel
  - Linux on arm64 or x64
  - Windows on x64

Windows arm64 and Linux musl distributions such as Alpine are not currently supported.

The first `opscanvas` command downloads and checksum-verifies the one binary needed by your
computer. It therefore needs network access even though the installed daemon runs locally.

## Supported AI harnesses

OpsCanvas is built and tested for Claude Code. Running `opscanvas setup` can also register
other harnesses when it finds them on your computer; the list below says which we treat as
supported and which we treat as experimental.

### Supported

- Claude Code (CLI and desktop)

### Experimental

- Antigravity
- Codex
- Copilot CLI
- Cursor
- Grok
- OpenCode

## Workspace selection in a chat

A Workspace selects Local data or one Team's data. In a harness with verified chat identity,
your chat starts with the Team you joined most recently among your current memberships with
valid Pro access. Creating a Team establishes membership just as accepting an invitation does. If you are signed out, or a successful lookup finds no such
Team, the chat starts in Local.

Ask the assistant to use `status` to inspect the chat's Workspace, `list_teams` to find your
Teams, or `use_workspace` to save a different Team or Local. A Workspace supplied on one data
tool call applies only to that call. Changing the browser's selected Team does not change the
chat's saved Workspace.

The saved choice survives reconnect and restart, and expires after 30 idle days. Creating a Team or accepting
another invitation or changing Pro access affects chats that still need an initial choice,
not an existing unexpired choice. A resumed expired chat, or an older chat that used Local
without saving a choice, initializes under the new rule. Explicitly saved Local is preserved
while unexpired, including after signing in.

If account lookup fails, retry after restoring connectivity or reconnecting your account, or
explicitly select Local. A failed lookup does not silently save Local. A selected Team still
needs current access and a usable local copy. Follow the operation's recovery guidance when
those are unavailable; the chat will not switch to another Team automatically.

On turns using OpsCanvas tools, the assistant is instructed to begin its answer with a
`Current OpsCanvas Team` block naming the Team that supplied the data, or Local. A one-call
override names the Team used for that answer. A failed call that cannot tell which Workspace
the chat uses has no block. Internal Team IDs remain in tool metadata.
"Team name unavailable" means the Team is known but its name could not be displayed; Unknown
means the Workspace could not be determined. This heading appears after tool execution and
is rendered by the harness model. It is not confirmation before an operation, and does not
replace any required approval. Turns without OpsCanvas tool calls have no persistent scope
indicator.

## Install on macOS

Open Terminal and run:

```bash
npm install -g @opscanvas/opscanvas
opscanvas setup
```

Setup registers OpsCanvas with each harness it finds and installs the background process as a
launch agent for your macOS user.

## Install on Linux

Open a terminal and run:

```bash
npm install -g @opscanvas/opscanvas
opscanvas setup
```

Setup registers OpsCanvas with each harness it finds and installs the background process as a
`systemd --user` service.

Some Linux environments do not provide a user-level service manager. Setup reports that condition
instead of pretending the service was registered. Run the following command to start OpsCanvas for
the current login:

```bash
opscanvas service restart
```

On a computer without a user-level service manager, run it again after each reboot.

## Install on Windows

Windows x64 is supported. Windows arm64 is not currently supported.

Open PowerShell or Windows Terminal and run:

```powershell
npm install -g @opscanvas/opscanvas
opscanvas setup
```

Setup registers OpsCanvas with each harness it finds and installs the background process as a
scheduled task for your Windows user.

## Install as a Claude Code plugin

In Claude Code, OpsCanvas can also be installed from its plugin marketplace. The plugin gives
Claude Code the OpsCanvas MCP server, hooks, and skills, including the setup skill. It does not
install or start the background process, so setup still has to run once on the machine, and the
setup skill runs it for you from inside Claude Code.

Install the plugin first:

```bash
claude plugin marketplace add TheRealOpsCanvas/opscanvas-claude-plugin
claude plugin install opscanvas@opscanvas
```

Inside a Claude Code session, `/plugin marketplace add TheRealOpsCanvas/opscanvas-claude-plugin`
and `/plugin install opscanvas@opscanvas` do the same.

Then finish setup from Claude Code. In a session started after the install, run:

```text
/opscanvas:setup
```

Asking Claude Code to set up OpsCanvas in your own words starts the same skill. It:

1. Looks for the usual repository folders (`~/src`, `~/dev`, `~/code`, `~/Projects`,
   `~/workspace`, `~/repos`) and asks which hold the repositories you want OpsCanvas to scan. You
   can name other folders, or none.
2. Runs setup for the folders you confirm, through the package at the plugin's version, as
   `npx @opscanvas/opscanvas@<version> setup --repos <folder> --repos <folder>`, never with
   `sudo`. Claude Code asks before it runs the command, unless you have already allowed it.
3. Checks that OpsCanvas answers, gives you the browser app's address, and points you to
   `find_identity` if you want OpsCanvas to read your cloud.

Setup records the repositories it finds; it does not analyze them. OpsCanvas then tells Claude
Code how many are waiting. Run `/opscanvas:analyze-infra`, or ask Claude Code to analyze them,
and what it proposes waits on Confirm for you to review.

Run `/opscanvas:setup` again whenever you want OpsCanvas to scan more repository folders.

To run setup yourself instead, run it in a terminal, where it asks the same questions, with
`<version>` the plugin's version as `claude plugin list` shows it:

```bash
npx @opscanvas/opscanvas@<version> setup
```

Setup brings the plugin to its own version, because the plugin's sessions read the analyze skill
the plugin carries and the daemon setup starts names the parts of it to read. Run from a release
newer than the plugin, setup first updates the plugin through Claude Code
(`claude plugin update opscanvas@opscanvas --scope user`) and tells you to restart Claude Code;
if that brings the plugin past setup's own release, setup stops there, as below. Run
from a release older than the plugin, as an unpinned `npx` can be when it reuses a cached copy,
setup stops before it changes anything and names the command at the plugin's version. A plugin
installed by managed settings is not setup's to update: setup names its version for whoever
manages Claude Code's settings. Neither is one installed at project or local scope: setup names
its version and the `claude plugin update` command to run from that repository.

If you also installed the npm package, `opscanvas setup` is the same command. Setup finds the
plugin and leaves Claude Code's registration to it: it writes no Claude Code MCP server, hooks, or
skills of its own, removes any an earlier setup wrote, and still writes the approval Claude Code
needs for the plugin's tools. Every other harness is registered as usual.

This route requires Node 22.13 or newer on `PATH`, because Claude Code starts OpsCanvas through
Node in every session.

Claude Code names a plugin's skills under the plugin, so through the plugin a starter skill's
command is `/opscanvas:<skill>`, such as `/opscanvas:orient What runs where?`.

Setup defers to the plugin when it is enabled at **user** scope or by **managed** settings — the
scopes that start the plugin's server in every Claude Code session. In those cases setup writes
only the approval for the plugin's tools.

A plugin that is disabled, limited to **project** or **local** scope, or **synced** from a
claude.ai account (including an Anthropic directory install that arrives through account sync) is
not treated as session-wide. Setup still registers Claude Code directly so ordinary sessions have
OpsCanvas, and it keeps any existing approval for the plugin's tools so sessions that do load the
plugin keep working. Those machines can therefore show two OpsCanvas servers in the sessions where
the plugin also loads. Prefer a user-scope or managed install when you want a single registration.

Run setup again after installing, enabling, disabling, or removing the plugin, so Claude Code's
registration matches how the plugin is installed.

## Complete setup

Installing the npm package only places the launcher on your computer. It does not register
OpsCanvas with a harness or start the background process. Run `opscanvas setup` from an interactive
terminal so it can:

1. Register OpsCanvas at the user level with each harness installed on the computer that setup
   knows how to configure.
2. Install its discovery hooks, skills, and required harness approval. The skills are
   `find_identity`, `opscanvas-analyze-infra` (which analyzes the repositories OpsCanvas says are
   awaiting analysis), `opscanvas-setup` (which runs setup and records repository roots when no
   daemon is set up yet or when you ask to add repositories), and the starter skills, which the
   Help pages in the browser app walk through: Getting started says what the install lets you
   do, and Examples shows each job.
   Each run replaces them as shipped and removes any the release no longer ships, including any
   other directory carrying the `opscanvas-starter-` prefix, so to change one, copy its directory
   to a name without that prefix, set `name:` in the copy's `SKILL.md` to the new name, and edit
   the copy.
   A starter skill runs only when you start it by its command, followed by your question:
   `/opscanvas:orient What runs where?` in Claude Code through the plugin, and
   `$opscanvas-starter-orient What runs where?` in Codex. Claude Code and Cursor keep the starter
   skills' descriptions out of the model's context until you do, and Codex does not load one on
   its own. Other harnesses still list them, and their model may load one on its own.
3. Register and start its background process.
4. Ask where your repositories are located, or record the directories passed with repeatable
   `--repos <dir>` (or `--repos=<dir>`) flags. Leading `~` is expanded, missing directories fail
   fast rather than being skipped, and `--repos` works without an interactive terminal (including
   when an agent runs setup through the setup skill).
5. Ask which cloud identities you want to use.

With the OpsCanvas plugin installed in Claude Code, Claude Code's server, hooks, and skills come
from the plugin instead, and setup writes only its approval there. See
[Install as a Claude Code plugin](#install-as-a-claude-code-plugin).

Reconnect the OpsCanvas MCP server or restart any harness that was open when setup ran.
A new chat can retain the old MCP process and command arguments.

Setup also repairs missing or outdated cost schedules using each source's saved daily time.
If scheduling cannot be inspected or repaired, setup reports that specific failure and completes
the remaining settings and collection steps. The final summary says cost scheduling needs
attention; it does not claim the schedule is healthy. Fix the reported scheduler issue and run
`opscanvas setup` again to retry. A daemon that cannot start or answer still stops setup.

## What OpsCanvas downloads, sends, and connects to

OpsCanvas runs on your computer. Its background process, its MCP server, the plugin's hooks and
the browser app talk to each other only on `127.0.0.1`. What it learns about your estate
(topology, cost data, identities and your answers) is kept in its data directory, listed under
[Data retained after uninstall](#data-retained-after-uninstall). This is everything it reaches
beyond your computer, and when.

**The OpsCanvas binary, once per version.** The npm package and the Claude Code plugin carry a
small Node launcher, not OpsCanvas itself. The first time a version runs, the launcher downloads
the compiled binary for your platform from `packages.opscanvas.io`. It checks the download's
SHA-256 checksum against the one listed for that platform in the package's own `package.json`
(`opscanvasBinaries`), and refuses a binary that does not match. It keeps the verified binary in
its cache and does not download that version again. The binary is the OpsCanvas background
process, MCP server and command line in one executable, the same for both routes. To download it
from your own mirror instead, see [Network and proxy configuration](#network-and-proxy-configuration).

**Update checks.** The background process asks `registry.npmjs.org` for the latest published
version of `@opscanvas/opscanvas`, at most every four hours, so it can tell you when an update is
out. The request carries nothing about you or your estate. To turn it off, run setup with
`--no-update-check`.

**Usage telemetry, only if you agree to it.** Setup asks whether to share usage telemetry when you
run it in a terminal. The suggested answer is yes, and nothing is sent until you give it. Setup run
through `/opscanvas:setup` or another agent has no terminal, so it does not ask and leaves your
answer as it was: on a computer where nobody has answered yes, nothing is sent, and once someone
has, events are sent however OpsCanvas is used, agents included. When you agree, the background
process sends a small event to the OpsCanvas user service at
`user-svc.opscanvas-prod.production.opscanvas.io` each time a tool is called, setup runs, an
identity is found, approved or removed, a cost import publishes, or a harness hands OpsCanvas
session details it cannot read. Each event carries a random installation id made on your
computer, the OpsCanvas version, your platform and the event's kind. Some kinds add a tool or
provider name, an outcome such as `approved`, a fixed diagnostic reason or a harness name. A cost
import adds the range its duration, row count and database size fell in, such as `10k_to_100k`
rows, never the numbers. No event carries repository contents, prompts, topology, cost figures, account ids or
credentials. To stop it, run setup in a terminal again and answer no.

**Your OpsCanvas account, Teams and feedback, only when you use them.** Signing in opens
`app.opscanvas.io` in your browser, and the background process exchanges sign-in tokens with the
OpsCanvas user service. A Team workspace sends that service the topology you publish to the Team
and downloads the topology the Team shares. Feedback you submit in the browser app is sent with
the installation id, the OpsCanvas version and your platform.

**Your cloud and your code, with your own credentials.** Each of these starts with something you
do: setting up a cost source, approving an identity, or asking for repositories to be analyzed.
Each request goes from your computer straight to the provider, not through OpsCanvas:

- Cost from AWS: the AWS APIs (`*.amazonaws.com`) for the data export, its CloudFormation stack
  and the S3 bucket it writes to, through your AWS profile.
- Cost from Azure: Azure Resource Manager (`management.azure.com`), Microsoft Graph
  (`graph.microsoft.com`) and the export's storage account (`*.blob.core.windows.net`), through
  your Azure CLI sign-in (`login.microsoftonline.com`).
- Checking an identity you approve: `aws`, `az`, `gcloud`, `gh`, `glab` or `kubectl`, which reach
  that provider (`*.googleapis.com`, `github.com`, `gitlab.com`, or your own GitHub or GitLab
  host) or your cluster's API server.
- Analyzing your repositories: `git`, with your existing Git credentials, against the remotes of
  the repositories you asked OpsCanvas to scan, whether or not you approved an identity. When an
  analysis names a CI variable a pipeline's cloud identity comes from, OpsCanvas reads that
  variable with your own `gh` or `glab` from GitHub's or GitLab's API, or from your own GitHub or
  GitLab host. It keeps a value only where it completes that identity, and a masked value only
  where it is a bare account, project or subscription id that holds no credential.

The Claude Code plugin lists these hosts under `network.hosts` in its `plugin.json`.

## Network and proxy configuration

The first invocation downloads a platform-specific binary and verifies it against a checksum
included in the npm package.

OpsCanvas honors `HTTPS_PROXY` and `NO_PROXY` during that download. In an air-gapped or
restricted environment, an administrator must provide an approved mirror and set
`OPERATOR_BINARY_BASE_URL` to its base URL.

## Check the background process

Use these commands on any supported operating system:

```bash
opscanvas service status
opscanvas service restart
```

`service status` reports what the operating system's service manager knows. `service restart`
gets the daemon running now, whether or not service registration exists. Run `opscanvas setup`
again if it should also start automatically at the next login.

`service restart` restarts the version you set up; it never takes up a new one. After an upgrade,
while the service registration still names the previous version's binary, it refuses, changes
nothing, and names `opscanvas setup`, which is what takes up a new version.

## Upgrade

### macOS and Linux

Install the latest package and run setup again:

```bash
npm install -g @opscanvas/opscanvas
opscanvas setup
```

Running setup is required. It removes old fixed Local/Team MCP and discovery-hook startup
arguments, preserves Team data and saved chat choices, and updates owned native adapters.
Reconnect the OpsCanvas MCP server or restart the harness afterward. It also replaces the daemon that is still
serving the previous version, and brings the Claude Code plugin, if you installed it, to the same
version.

Start a new harness session after setup. A session left open across the upgrade still holds the
previous version's analyze skill, so OpsCanvas refuses to prepare analysis for it and says to
start a new session.

### The Claude Code plugin

Update the plugin, restart Claude Code, and run `/opscanvas:setup` again in a new session:

```bash
claude plugin update opscanvas@opscanvas --scope user
```

Setup is what replaces the daemon still serving the previous version. Until it runs, the plugin's
sessions refuse that daemon and name the setup command at the plugin's version. Running setup at a
newer release first works too: setup updates the plugin itself. A plugin from before the analyze
skill carried the extraction guidance is refused by the daemon instead, which names its own
version: update the plugin to it, or run setup at it, then start a new session.

### Windows

From 0.1.1 on, upgrade as on macOS and Linux: install the latest package and run `opscanvas setup`.

If you are upgrading from a version earlier than 0.1.1, stop and unregister the current
installation before npm replaces the package:

```powershell
opscanvas uninstall
npm install -g @opscanvas/opscanvas
opscanvas setup
```

Those versions run the binary from inside the package, and Windows can prevent npm from replacing
a running executable. Without the uninstall step, npm may report success while the previous version
keeps running, and a later upgrade may fail.

## Troubleshooting

### `opscanvas` is not found

Open a new terminal after installation. If the command is still unavailable, check that npm's
global executable directory is on `PATH`:

- macOS and Linux: normally `$(npm prefix -g)/bin`
- Windows: normally the directory reported by `npm prefix -g`

Node version managers keep global packages separate for each Node installation. Use the same
active Node version when installing and running OpsCanvas.

If npm reports a permissions error (`EACCES`) during a global installation on macOS or Linux,
follow npm's guide to
[resolving EACCES permissions errors](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally),
which sets up a user-owned global directory or a Node version manager.

If you installed with `sudo` anyway, run `opscanvas setup`, `opscanvas service restart` and
`opscanvas uninstall` without it. They act on the OpsCanvas of the user they run as, so under `sudo`
they would act on root's rather than yours, and they refuse to run under `sudo` for that reason.

### OpsCanvas does not appear in the harness

Run `opscanvas setup`; npm installation alone does not configure a harness. Then start a new
harness session. Setup configures only harnesses it finds on the computer, and it is safe to run
again without creating duplicate registrations.

If setup says it could not read whether the OpsCanvas plugin is installed, it left Claude Code as
it was. The message quotes what `claude plugin list --json` said. Update Claude Code if it cannot
list plugins as JSON, then run `opscanvas setup` again.

### The daemon is unavailable

Run:

```bash
opscanvas service status
opscanvas service restart
```

If restart works but OpsCanvas does not return after login, run `opscanvas setup` again to repair
service registration.

### The binary cannot be downloaded

Check that your operating system and architecture are supported, then check firewall and proxy
access. Use `HTTPS_PROXY` and `NO_PROXY` where required. An air-gapped computer needs an internal
mirror configured through `OPERATOR_BINARY_BASE_URL`.

### An upgrade still runs the old version

Run `opscanvas setup` after the npm installation. Setup replaces the running daemon; npm
installation alone does not, and neither does `opscanvas service restart`, which refuses until
setup has run at the new version.

### Analysis is refused: the daemon runs another version

OpsCanvas prepares analysis only when the daemon is the same version as the session's analyze
skill. The refusal names setup at the daemon's version. Run it if setup has not run at that
version, which also brings the Claude Code plugin to it, then start a new harness session so it
loads the skill of that version. A session started before the upgrade is told to start a new
one.

## Uninstall

Run these commands in this order on macOS, Linux, or Windows:

```bash
opscanvas uninstall
npm uninstall -g @opscanvas/opscanvas
```

The order matters:

1. `opscanvas uninstall` unregisters OpsCanvas from every harness, removes its hooks, the
   skills it installed, and approval, stops the daemon, removes its operating-system service registration, and clears
   downloaded binaries.
2. `npm uninstall -g` removes the launcher and npm package files.

Running only the npm command cannot perform the first step. It can leave a daemon running, a
service registration trying to start it at login, and hooks continuing to run in harness
sessions.

### Remove the Claude Code plugin

`opscanvas uninstall` leaves the OpsCanvas plugin installed in Claude Code and names the command
that removes it. Run them in this order:

```bash
opscanvas uninstall
claude plugin uninstall opscanvas@opscanvas
```

If you never installed the npm package, run `npx @opscanvas/opscanvas uninstall` in place of
`opscanvas uninstall`; if you did, finish with `npm uninstall -g @opscanvas/opscanvas` as above.
`opscanvas uninstall` comes first because removing the plugin does not stop the background
process or remove its service. Remove the plugin before starting another Claude Code session:
until then, Claude Code keeps starting OpsCanvas through it.

A plugin synced from your claude.ai account is turned off at claude.ai instead, and one your
organization installed through managed settings can only be removed by an administrator.

### Data retained after uninstall

Uninstall deliberately preserves your OpsCanvas data and prints its location. The usual locations
are:

- macOS: `~/Library/Application Support/opscanvas/operator`
- Linux: `${XDG_CONFIG_HOME}/opscanvas/operator`, or `~/.config/opscanvas/operator` when
  `XDG_CONFIG_HOME` is not set
- Windows: `%LOCALAPPDATA%\opscanvas\operator`

Delete that directory separately only if you also want to erase the retained data.

### Verify removal

Run:

```bash
npm -g list
```

`@opscanvas/opscanvas` should not appear.

A shell that previously ran `opscanvas` may remember its deleted command path. Open a new terminal,
or run `hash -r` in Bash, to clear that shell cache. Seeing the old missing path after npm removal
does not mean npm reinstalled the package.
