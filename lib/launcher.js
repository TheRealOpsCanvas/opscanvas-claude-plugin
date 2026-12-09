// config/environment.mjs
var environmentRegistry = {
  OPERATOR_HOSTED_APP_URL: {
    kind: "production-default",
    default: "https://app.opscanvas.io",
    emptyIsUnset: true,
    format: "https-origin",
    buildDefine: "OPERATOR_DEFAULT_HOSTED_APP_URL",
    description: "Unset or empty overrides use the verified production hosted origin; builds may embed another exact HTTPS origin."
  },
  OPERATOR_USER_SERVICE_URL: {
    kind: "production-default",
    default: "https://user-svc.opscanvas-prod.production.opscanvas.io",
    description: "Uses the declared production default when no override is supplied."
  },
  OPERATOR_NPM_REGISTRY: {
    kind: "production-default",
    default: "https://registry.npmjs.org",
    description: "Uses the declared production default when no override is supplied."
  },
  OPERATOR_ACCOUNT_ISSUER: {
    kind: "production-default",
    default: "user-service",
    description: "Uses the declared production default when no override is supplied."
  },
  OPERATOR_ACCOUNT_USER_SERVICE_AUDIENCE: {
    kind: "production-default",
    default: "user-service",
    description: "Uses the declared production default when no override is supplied."
  },
  OPERATOR_ACCOUNT_API_AUDIENCE: {
    kind: "production-default",
    default: "opsrunner-api",
    description: "Uses the declared production default when no override is supplied."
  },
  OPERATOR_API_URL: {
    kind: "optional",
    format: "https-origin",
    description: "The unused internal opsrunner-api identity client refuses requests until its HTTPS origin is configured; sign-in does not require it.",
    whenAbsent: "disable-capability"
  },
  OPERATOR_BINARY_BASE_URL: {
    kind: "optional",
    description: "Uses the published package manifest binary URL; an override changes its origin for a mirror.",
    whenAbsent: "package-manifest"
  },
  OPERATOR_MAIN_PACKAGE_NAME: {
    kind: "optional",
    description: "Uses the executable/package channel identity; launcher supplies its published manifest name for uninstall guidance and, when opscanvas is not on PATH, for the npx command messages name.",
    whenAbsent: "executable-identity"
  },
  OPERATOR_BUILD_VERSION: {
    kind: "optional",
    description: "Build uses package.json version; release scripts supply the actual published version.",
    whenAbsent: "package-version"
  },
  OPERATOR_DEPLOYED_GRAPH_METADATA_URL: {
    kind: "optional",
    whenAbsent: "disable-capability",
    description: "Public release admission requires this URL for deployed graph compatibility proof; absence refuses a new public release. Private prereleases do not use this capability."
  },
  HOME: {
    kind: "host",
    description: "Required for Unix per-user state; missing HOME is an actionable configuration failure.",
    whenAbsent: "platform-policy"
  },
  SUDO_USER: {
    kind: "host",
    whenAbsent: "platform-policy",
    description: "Without a sudo invoker marker, UID 0 alone does not refuse setup or service mutation; native root/container use remains supported."
  },
  LOCALAPPDATA: {
    kind: "host",
    description: "Required for Windows local state; missing value is an actionable configuration failure.",
    whenAbsent: "platform-policy"
  },
  USERPROFILE: {
    kind: "host",
    description: "Inherited Windows user home for child tools; host APIs otherwise determine the home.",
    whenAbsent: "platform-policy"
  },
  APPDATA: {
    kind: "host",
    description: "Claude installation discovery omits this location when unavailable.",
    whenAbsent: "platform-policy"
  },
  GIT_SSH_COMMAND: {
    kind: "host",
    description: "The SSH command Git runs, before core.sshCommand; Repo resolution runs it with -G the way Git would, and plain ssh when neither this, core.sshCommand nor GIT_SSH is set.",
    whenAbsent: "platform-policy"
  },
  GIT_SSH: {
    kind: "host",
    description: "The SSH program Git runs when neither GIT_SSH_COMMAND nor core.sshCommand is set; Repo resolution runs it with -G, and plain ssh when it is unset too.",
    whenAbsent: "platform-policy"
  },
  PATH: {
    kind: "host",
    description: "Commands are found only on the supplied search path; missing commands are reported by their owning subsystem.",
    whenAbsent: "platform-policy"
  },
  npm_command: {
    kind: "host",
    description: "npm sets exec for npx and npm exec, whose PATH carries the package's own opscanvas for that one command; messages then name the npx command. Absent, the PATH lookup decides.",
    whenAbsent: "platform-policy"
  },
  SystemRoot: {
    kind: "host",
    description: "Windows platform tool lookup uses the supplied root; absence is handled by the platform adapter.",
    whenAbsent: "platform-policy"
  },
  WINDIR: {
    kind: "host",
    description: "Forwarded only when present to credential helper subprocesses.",
    whenAbsent: "platform-policy"
  },
  TEMP: {
    kind: "host",
    description: "Forwarded only when present to credential helper subprocesses.",
    whenAbsent: "platform-policy"
  },
  TMP: {
    kind: "host",
    description: "Forwarded only when present to credential helper subprocesses.",
    whenAbsent: "platform-policy"
  },
  USER: {
    kind: "host",
    description: "Uses USERNAME or OS userInfo when absent.",
    whenAbsent: "platform-policy"
  },
  USERNAME: {
    kind: "host",
    description: "Uses USER or OS userInfo when absent.",
    whenAbsent: "platform-policy"
  },
  USERDOMAIN: {
    kind: "host",
    description: "Uses the username without a domain prefix.",
    whenAbsent: "platform-policy"
  },
  XDG_CONFIG_HOME: {
    kind: "host",
    description: "Linux config root uses HOME/.config when absent or relative; macOS and Windows use their platform roots independently of XDG.",
    whenAbsent: "platform-policy"
  },
  XDG_CACHE_HOME: {
    kind: "host",
    description: "Linux cache root uses HOME/.cache when absent or relative; macOS uses HOME/Library/Caches and Windows uses LOCALAPPDATA.",
    whenAbsent: "platform-policy"
  },
  CI: {
    kind: "host",
    description: "Interactive prompts use the existing terminal decision when CI is not set.",
    whenAbsent: "platform-policy"
  },
  NODE_OPTIONS: {
    kind: "host",
    description: "Tooling supplies its documented heap limit when no heap option is inherited.",
    whenAbsent: "platform-policy"
  },
  GITHUB_ACTIONS: {
    kind: "host",
    description: "Merge-message checks print ordinary diagnostics rather than workflow annotations.",
    whenAbsent: "platform-policy"
  },
  npm_execpath: {
    kind: "host",
    description: "Tooling falls back to the platform npm executable.",
    whenAbsent: "platform-policy"
  },
  npm_node_execpath: {
    kind: "host",
    description: "Tooling uses the current Node executable.",
    whenAbsent: "platform-policy"
  },
  SSL_CERT_FILE: {
    kind: "host",
    description: "Credential helpers inherit no file override; TLS uses their standard trust.",
    whenAbsent: "platform-policy"
  },
  SSL_CERT_DIR: {
    kind: "host",
    description: "Credential helpers inherit no directory override; TLS uses their standard trust.",
    whenAbsent: "platform-policy"
  },
  CLAUDE_CONFIG_DIR: {
    kind: "optional",
    description: "Uses User home/.claude; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  CODEX_HOME: {
    kind: "optional",
    description: "Uses User home/.codex; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  GROK_HOME: {
    kind: "optional",
    description: "Uses User home/.grok; supplied paths name the exact native configuration root. Empty supplied input makes only Grok setup and uninstall unavailable without choosing another root.",
    whenAbsent: "platform-default"
  },
  COPILOT_HOME: {
    kind: "optional",
    description: "Uses User home/.copilot for Copilot configuration during setup and uninstall. Supplied paths name the exact root; empty input makes only Copilot setup and uninstall unavailable. Native session hooks do not read this directory.",
    whenAbsent: "platform-default"
  },
  CURSOR_CONFIG_DIR: {
    kind: "optional",
    description: "Uses User home/.cursor; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  OPENCODE_CONFIG_DIR: {
    kind: "optional",
    description: "Uses Platform OpenCode config directory; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  AZURE_CONFIG_DIR: {
    kind: "optional",
    description: "Uses User home/.azure; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  CLOUDSDK_CONFIG: {
    kind: "optional",
    description: "Uses User home/.config/gcloud on Unix-like hosts or APPDATA/gcloud on Windows; supplied paths relocate the gcloud configuration root.",
    whenAbsent: "platform-default"
  },
  AWS_CONFIG_FILE: {
    kind: "optional",
    description: "Uses User home/.aws/config; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  AWS_SHARED_CREDENTIALS_FILE: {
    kind: "optional",
    description: "Uses User home/.aws/credentials; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  KUBECONFIG: {
    kind: "optional",
    description: "Uses User home/.kube/config; supplied paths retain the existing resolver validation.",
    whenAbsent: "platform-default"
  },
  HTTP_PROXY: {
    kind: "optional",
    description: "Launcher connects directly when its protocol proxy is absent; otherwise uses the configured proxy.",
    whenAbsent: "platform-default"
  },
  HTTPS_PROXY: {
    kind: "optional",
    description: "Launcher connects directly when its protocol proxy is absent; otherwise uses the configured proxy.",
    whenAbsent: "platform-default"
  },
  http_proxy: {
    kind: "optional",
    description: "Launcher connects directly when its protocol proxy is absent; otherwise uses the configured proxy.",
    whenAbsent: "platform-default"
  },
  https_proxy: {
    kind: "optional",
    description: "Launcher connects directly when its protocol proxy is absent; otherwise uses the configured proxy.",
    whenAbsent: "platform-default"
  },
  NO_PROXY: {
    kind: "optional",
    description: "No hosts are exempted from the configured proxy when absent.",
    whenAbsent: "platform-default"
  },
  no_proxy: {
    kind: "optional",
    description: "No hosts are exempted from the configured proxy when absent.",
    whenAbsent: "platform-default"
  },
  AWS_CA_BUNDLE: {
    kind: "optional",
    description: "Uses AWS CLI standard TLS trust unless an explicit CA bundle is retained.",
    whenAbsent: "platform-default"
  },
  AWS_CLI_AUTO_PROMPT: {
    kind: "optional",
    description: "Owned AWS child invocations explicitly set off.",
    whenAbsent: "child-policy"
  },
  AWS_EC2_METADATA_DISABLED: {
    kind: "optional",
    description: "Owned AWS child invocations explicitly set true.",
    whenAbsent: "child-policy"
  },
  AWS_PAGER: {
    kind: "optional",
    description: "Owned AWS child invocations explicitly disable paging.",
    whenAbsent: "child-policy"
  },
  BOTO_CONFIG: {
    kind: "optional",
    description: "Owned AWS child invocations explicitly use the platform null device, excluding ambient boto credentials.",
    whenAbsent: "child-policy"
  },
  GH_TOKEN: {
    kind: "secret",
    description: "Never defaulted or logged. Presence only contributes to VCS identity discovery; the corresponding tool may use its own authenticated configuration.",
    whenAbsent: "external-credentials"
  },
  GITHUB_TOKEN: {
    kind: "secret",
    description: "Never defaulted or logged. Presence only contributes to VCS identity discovery; the corresponding tool may use its own authenticated configuration.",
    whenAbsent: "external-credentials"
  },
  GITLAB_TOKEN: {
    kind: "secret",
    description: "Never defaulted or logged. Presence only contributes to VCS identity discovery; the corresponding tool may use its own authenticated configuration.",
    whenAbsent: "external-credentials"
  },
  NODE_AUTH_TOKEN: {
    kind: "secret",
    description: "Never defaulted. npm owns release authentication and may obtain it through npm configuration instead.",
    whenAbsent: "external-credentials"
  },
  OPSCANVAS_DISCOVERY_HOOK: {
    kind: "optional",
    description: "Generated hook child invocations set 1; ordinary processes do not carry the hook marker.",
    whenAbsent: "platform-default"
  },
  OPSCANVAS_SNAPSHOT_DIR: {
    kind: "development-only",
    description: "Developer snapshots use the existing config-root-relative store directory.",
    whenAbsent: "tooling-policy"
  },
  EXPECTED_MIGRATION: {
    kind: "development-only",
    description: "Seeds skip the optional migration assertion when absent or blank; opening the store still applies its normal migrations.",
    whenAbsent: "tooling-policy"
  },
  PR_TITLE: {
    kind: "development-only",
    description: "Merge-message tooling requires a supplied title argument or CI input.",
    whenAbsent: "tooling-policy"
  },
  PR_BODY: {
    kind: "development-only",
    description: "Merge-message tooling requires a supplied body argument or CI input.",
    whenAbsent: "tooling-policy"
  },
  OPS913_API_ORIGIN: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_API_REPO: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_API_TEST_DSN: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_BUN: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_FIXTURE_CA: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_FIXTURE_CERT: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_FIXTURE_KEY: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_GO: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_PRODUCER_FIXTURES: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_PRODUCER_READY: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_PYTEST: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_TEST_DSN: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_USER_SERVICE_REPO: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_WEB_PRODUCER_READY: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  OPS913_WEB_REPO: {
    kind: "development-only",
    description: "Isolated account acceptance requires this explicit fixture input and refuses missing values; never used by installed product code.",
    whenAbsent: "tooling-policy"
  },
  GOCACHE: {
    kind: "development-only",
    description: "Account acceptance refuses to run without an explicit isolated Go cache directory.",
    whenAbsent: "tooling-policy"
  },
  OPS913_REPORT: {
    kind: "development-only",
    description: "Account integration writes ops913-account-integration-report.json in the temporary directory when absent.",
    whenAbsent: "tooling-policy"
  },
  OPS913_WEB_REPORT: {
    kind: "development-only",
    description: "The acceptance orchestrator supplies an isolated hosted-app fixture report path; installed Operator never reads this.",
    whenAbsent: "tooling-policy"
  },
  OPS913_ACCEPTANCE_REPORT: {
    kind: "development-only",
    description: "Writes acceptance.json in its isolated temporary directory when absent.",
    whenAbsent: "tooling-policy"
  },
  TEAM_GRAPH_SEEDS: {
    kind: "development-only",
    description: "The Team graph round-trip properties run over their fixed list of seeds when absent; a count runs seeds 1 to that count instead.",
    whenAbsent: "tooling-policy"
  },
  TEAM_GRAPH_SEED: {
    kind: "development-only",
    description: "One seed the Team graph round-trip properties run alone, taking precedence over TEAM_GRAPH_SEEDS; when absent, TEAM_GRAPH_SEEDS decides.",
    whenAbsent: "tooling-policy"
  }
};
function formatConfigurationError(error) {
  switch (error.code) {
    case "missing_required":
      return `${error.setting} must be configured for ${error.requiredFor} builds`;
    case "invalid_https_origin":
      return `${error.setting} must be an exact HTTPS origin`;
    case "undeclared_setting":
      return `Undeclared environment setting: ${error.setting}`;
    case "no_production_default":
      return `${error.setting} has no declared production default`;
    case "invalid_declaration":
      return `${error.setting}: ${error.reason}`;
  }
}

class ConfigurationAccessError extends TypeError {
  code;
  setting;
  constructor(error) {
    super(formatConfigurationError(error));
    this.name = "ConfigurationAccessError";
    this.code = error.code;
    this.setting = error.setting;
  }
}
function definition(name) {
  if (!Object.hasOwn(environmentRegistry, name))
    throw new ConfigurationAccessError({ code: "undeclared_setting", setting: name });
  return environmentRegistry[name];
}
function processEnvironment() {
  return process.env;
}
function environmentValue(environment, name) {
  definition(name);
  return environment[name];
}

// packages/launcher/src/index.ts
import { spawnSync } from "node:child_process";
import { existsSync as existsSync3, readFileSync } from "node:fs";
import { rm as rm3 } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname as dirname3, join as join5 } from "node:path";

// packages/launcher/src/cache-root.ts
import { join } from "node:path";
function cacheRoot({
  platform,
  env
}) {
  if (platform === "win32") {
    const localAppData = environmentValue(env, "LOCALAPPDATA");
    if (localAppData === undefined || localAppData.length === 0) {
      return {
        ok: false,
        message: "LOCALAPPDATA is not set, and there is no other reliable per-user location on Windows"
      };
    }
    return {
      ok: true,
      value: join(localAppData, "opscanvas", "cache", "operator")
    };
  }
  const home = environmentValue(env, "HOME");
  if (home === undefined || home.length === 0) {
    return {
      ok: false,
      message: "HOME is not set, so there is no per-user location to store state in"
    };
  }
  if (platform === "darwin") {
    return {
      ok: true,
      value: join(home, "Library", "Caches", "opscanvas", "operator")
    };
  }
  const xdg = environmentValue(env, "XDG_CACHE_HOME");
  const base = xdg !== undefined && xdg.startsWith("/") ? xdg : join(home, ".cache");
  return { ok: true, value: join(base, "opscanvas", "operator") };
}

// packages/launcher/src/cached-copy.ts
import { randomUUID } from "node:crypto";
import { existsSync, readdirSync, statSync } from "node:fs";
import { chmod, cp, mkdir, rename, rm } from "node:fs/promises";
import { basename, dirname, join as join2 } from "node:path";
async function ensureCachedCopy({
  source,
  destination,
  executable = false
}) {
  await cleanStaleTemporaries(destination);
  if (existsSync(destination))
    return;
  await mkdir(dirname(destination), { recursive: true });
  const temporary = `${destination}.copying-${String(process.pid)}-${randomUUID()}`;
  await rm(temporary, { recursive: true, force: true });
  await cp(source, temporary, { recursive: true });
  if (executable)
    await chmod(temporary, 493);
  await renameIntoPlace(temporary, destination);
}
var RENAME_ATTEMPTS = 5;
var RENAME_RETRY_BASE_MS = 200;
function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
async function renameIntoPlace(temporary, destination, renameFn = rename, waitFn = wait) {
  let lastError;
  for (let attempt = 1;attempt <= RENAME_ATTEMPTS; attempt += 1) {
    try {
      await renameFn(temporary, destination);
      return "renamed";
    } catch (cause) {
      if (existsSync(destination)) {
        await rm(temporary, { recursive: true, force: true });
        return "already-there";
      }
      lastError = cause;
      if (attempt < RENAME_ATTEMPTS)
        await waitFn(RENAME_RETRY_BASE_MS * attempt);
    }
  }
  throw lastError;
}
function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
var STALE_TEMPORARY_MS = 60 * 60 * 1000;
async function cleanStaleTemporaries(destination, marker = "copying") {
  const directory = dirname(destination);
  const prefix = `${basename(destination)}.${marker}-`;
  let entries;
  try {
    entries = readdirSync(directory);
  } catch {
    return;
  }
  for (const entry of entries) {
    if (!entry.startsWith(prefix))
      continue;
    const path = join2(directory, entry);
    let ageMs = Infinity;
    try {
      ageMs = Date.now() - statSync(path).mtimeMs;
    } catch {
      continue;
    }
    const pid = Number.parseInt(entry.slice(prefix.length), 10);
    const stillInProgress = Number.isInteger(pid) && isAlive(pid) && ageMs < STALE_TEMPORARY_MS;
    if (stillInProgress)
      continue;
    await rm(path, { recursive: true, force: true }).catch(() => {});
  }
}

// packages/launcher/src/fetch-binary.ts
import { createHash } from "node:crypto";
import { chmod as chmod2, mkdir as mkdir2, readFile, rm as rm2, stat, writeFile } from "node:fs/promises";
import { createWriteStream, existsSync as existsSync2 } from "node:fs";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import tls from "node:tls";
import { dirname as dirname2 } from "node:path";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
var MAX_ATTEMPTS = 3;
var RETRY_BASE_MS = 500;
var MAX_REDIRECTS = 5;
var CONNECTING_TICK_MS = 400;
var WIDEST_PROGRESS_LABEL = "opscanvas: fetching the binary for this release, once per version";
var NARROWEST_PROGRESS_LABEL = "opscanvas";
var PROGRESS_LABELS = [
  WIDEST_PROGRESS_LABEL,
  "opscanvas: fetching the binary",
  NARROWEST_PROGRESS_LABEL
];
var PROGRESS_DETAIL_ROOM = 20;
var REQUEST_TIMEOUT_MS = 30000;
function resolveUrl(manifestUrl, env) {
  const override = environmentValue(env, "OPERATOR_BINARY_BASE_URL");
  if (override === undefined || override === "")
    return manifestUrl;
  const original = new URL(manifestUrl);
  const base = new URL(override.endsWith("/") ? override : `${override}/`);
  return new URL(`${original.pathname.replace(/^\//, "")}${original.search}`, base).toString();
}
async function sha256Of(path) {
  const hash = createHash("sha256");
  hash.update(await readFile(path));
  return hash.digest("hex");
}
async function matchesChecksum(path, sha256) {
  if (!existsSync2(path))
    return false;
  try {
    return await sha256Of(path) === sha256;
  } catch {
    return false;
  }
}
function verifiedMarkerOf(destination) {
  return `${destination}.sha256`;
}
function verifiedMarkerContent(sha256, size) {
  return `${sha256} ${String(size)}
`;
}
async function verifiedEarlier(path, sha256) {
  try {
    const [marker, file] = await Promise.all([
      readFile(verifiedMarkerOf(path), "utf8"),
      stat(path)
    ]);
    return marker === verifiedMarkerContent(sha256, file.size);
  } catch {
    return false;
  }
}
async function recordVerified(path, sha256) {
  try {
    const file = await stat(path);
    await writeFile(verifiedMarkerOf(path), verifiedMarkerContent(sha256, file.size));
    return;
  } catch (cause) {
    return cause instanceof Error ? cause.message : String(cause);
  }
}
function unmarkedWarning(reason) {
  return `opscanvas: could not record the verification marker (${reason}); this binary will be re-checked on every command
`;
}
function proxyFor(protocol, env) {
  const raw = protocol === "https:" ? environmentValue(env, "HTTPS_PROXY") ?? environmentValue(env, "https_proxy") : environmentValue(env, "HTTP_PROXY") ?? environmentValue(env, "http_proxy");
  if (raw === undefined || raw === "")
    return null;
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}
function bypassesProxy(host, env) {
  const noProxy = environmentValue(env, "NO_PROXY") ?? environmentValue(env, "no_proxy") ?? "";
  return noProxy.split(",").map((entry) => entry.trim()).filter((entry) => entry.length > 0).some((entry) => entry === "*" || host === entry || host.endsWith(`.${entry.replace(/^\./, "")}`));
}
function tunnelingAgent(proxy, targetIsHttps) {

  class TunnelAgent extends http.Agent {
    createConnection(options, callback) {
      const target = options.host ?? "";
      const targetPort = typeof options.port === "number" ? options.port : targetIsHttps ? 443 : 80;
      const proxyPort = proxy.port.length > 0 ? Number(proxy.port) : proxy.protocol === "https:" ? 443 : 80;
      const proxySocket = net.connect({
        host: proxy.hostname,
        port: proxyPort
      });
      const done = callback ?? (() => {});
      const fail = (err) => {
        proxySocket.destroy();
        const placeholder = new net.Socket;
        placeholder.destroy();
        done(err, placeholder);
      };
      proxySocket.once("error", fail);
      proxySocket.once("connect", () => {
        const auth = proxy.username.length > 0 ? `Proxy-Authorization: Basic ${Buffer.from(`${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password)}`).toString("base64")}\r
` : "";
        proxySocket.write(`CONNECT ${target}:${String(targetPort)} HTTP/1.1\r
Host: ${target}:${String(targetPort)}\r
${auth}Connection: keep-alive\r
\r
`);
      });
      let buffered = "";
      const onData = (chunk) => {
        buffered += chunk.toString("latin1");
        const headerEnd = buffered.indexOf(`\r
\r
`);
        if (headerEnd === -1)
          return;
        proxySocket.removeListener("data", onData);
        proxySocket.removeListener("error", fail);
        const statusLine = buffered.slice(0, buffered.indexOf(`\r
`));
        if (!/ 200 /.test(statusLine)) {
          fail(new Error(`proxy refused CONNECT ${target}:${String(targetPort)}: ${statusLine.trim()}`));
          return;
        }
        if (!targetIsHttps) {
          done(null, proxySocket);
          return;
        }
        const requestedServername = options.servername;
        const tlsSocket = tls.connect({
          socket: proxySocket,
          host: target,
          servername: typeof requestedServername === "string" ? requestedServername : target
        });
        tlsSocket.once("error", (err) => {
          done(err, tlsSocket);
        });
        tlsSocket.once("secureConnect", () => {
          done(null, tlsSocket);
        });
      };
      proxySocket.on("data", onData);
      return;
    }
  }
  return new TunnelAgent;
}
function open(url, env) {
  return new Promise((resolvePromise, reject) => {
    const parsed = new URL(url);
    const client = parsed.protocol === "http:" ? http : https;
    const proxy = bypassesProxy(parsed.hostname, env) ? null : proxyFor(parsed.protocol, env);
    const agent = proxy === null ? undefined : tunnelingAgent(proxy, parsed.protocol === "https:");
    const req = client.get(parsed, {
      agent,
      timeout: REQUEST_TIMEOUT_MS,
      headers: { "user-agent": "opscanvas-launcher" }
    }, (res) => {
      resolvePromise(res);
    });
    req.once("timeout", () => {
      req.destroy(new Error(`timed out after ${String(REQUEST_TIMEOUT_MS)}ms`));
    });
    req.once("error", reject);
  });
}
async function fetchToFile(url, destination, env, onProgress) {
  let current = url;
  for (let redirect = 0;redirect <= MAX_REDIRECTS; redirect += 1) {
    let response;
    try {
      response = await open(current, env);
    } catch (cause) {
      return {
        ok: false,
        message: cause instanceof Error ? cause.message : String(cause)
      };
    }
    const status = response.statusCode ?? 0;
    if (status >= 300 && status < 400) {
      const location = response.headers.location;
      response.resume();
      if (location === undefined)
        return {
          ok: false,
          message: `redirected with no Location header (status ${String(status)})`
        };
      current = new URL(location, current).toString();
      continue;
    }
    if (status !== 200) {
      response.resume();
      return { ok: false, message: `${current} answered ${String(status)}` };
    }
    const declared = Number(response.headers["content-length"]);
    const total = Number.isFinite(declared) && declared > 0 ? declared : null;
    const hash = createHash("sha256");
    let received = 0;
    const observe = new Transform({
      transform(chunk, _encoding, callback) {
        hash.update(chunk);
        received += chunk.length;
        onProgress(received, total);
        callback(null, chunk);
      }
    });
    try {
      await pipeline(response, observe, createWriteStream(destination));
    } catch (cause) {
      return {
        ok: false,
        message: cause instanceof Error ? cause.message : String(cause)
      };
    }
    return { ok: true, sha256: hash.digest("hex") };
  }
  return { ok: false, message: `too many redirects fetching ${url}` };
}
function megabytes(bytes) {
  return String(Math.round(bytes / 1e6));
}
function progressLabelFor(width) {
  return PROGRESS_LABELS.find((candidate) => candidate.length + PROGRESS_DETAIL_ROOM <= width - 1) ?? NARROWEST_PROGRESS_LABEL;
}
function fetchProgress(report, reportWidth) {
  const label = reportWidth === null ? WIDEST_PROGRESS_LABEL : progressLabelFor(reportWidth);
  let open = false;
  let announced = false;
  let lastDetail = "";
  const show = (detail, final) => {
    if (reportWidth === null) {
      report(`${label}${detail}
`);
      return;
    }
    const line = `${label}${detail}`.slice(0, Math.max(reportWidth - 1, 1));
    report(`${open ? "\r\x1B[K" : ""}${line}${final ? `
` : ""}`);
    open = !final;
  };
  let connecting;
  let dots = 0;
  const showConnecting = () => {
    dots = dots % 3 + 1;
    show(`, connecting${".".repeat(dots)}`, false);
  };
  const stopConnecting = () => {
    if (connecting !== undefined)
      clearInterval(connecting);
    connecting = undefined;
    dots = 0;
  };
  return {
    started: () => {
      if (reportWidth === null) {
        if (announced)
          return;
        announced = true;
        show("...", false);
        return;
      }
      showConnecting();
      connecting = setInterval(showConnecting, CONNECTING_TICK_MS);
      connecting.unref();
    },
    received: (bytes, total) => {
      if (reportWidth === null)
        return;
      stopConnecting();
      const detail = total === null ? `... ${megabytes(bytes)} MB` : `... ${String(Math.floor(bytes / total * 100))}% of ${megabytes(total)} MB`;
      if (detail === lastDetail)
        return;
      lastDetail = detail;
      show(detail, false);
    },
    finished: () => {
      stopConnecting();
      show("... done", true);
    },
    interrupted: () => {
      stopConnecting();
      if (open)
        report(`
`);
      open = false;
      lastDetail = "";
    }
  };
}
function delay(ms) {
  return new Promise((resolvePromise) => {
    setTimeout(resolvePromise, ms);
  });
}
async function publish(temp, request) {
  await chmod2(temp, 493);
  const landed = await renameIntoPlace(temp, request.destination);
  if (landed === "already-there" && !await matchesChecksum(request.destination, request.sha256))
    return {
      ok: false,
      message: `${request.destination} could not be replaced, and what is already there does not match the published checksum`
    };
  return { ok: true, unmarked: await recordVerified(request.destination, request.sha256) };
}
async function ensureBinary(request) {
  await cleanStaleTemporaries(request.destination, "download");
  if (await verifiedEarlier(request.destination, request.sha256))
    return { ok: true };
  if (await matchesChecksum(request.destination, request.sha256)) {
    const unmarked = await recordVerified(request.destination, request.sha256);
    if (unmarked !== undefined)
      request.report(unmarkedWarning(unmarked));
    return { ok: true };
  }
  const url = resolveUrl(request.url, request.env);
  await mkdir2(dirname2(request.destination), { recursive: true });
  const temp = `${request.destination}.download-${String(process.pid)}`;
  const progress = fetchProgress(request.report, request.reportWidth);
  let lastError = "";
  for (let attempt = 1;attempt <= MAX_ATTEMPTS; attempt += 1) {
    progress.started();
    const fetched = await fetchToFile(url, temp, request.env, progress.received);
    if (fetched.ok && fetched.sha256 === request.sha256) {
      const published = await publish(temp, request).catch((cause) => ({
        ok: false,
        message: cause instanceof Error ? cause.message : String(cause)
      }));
      if (published.ok) {
        progress.finished();
        if (published.unmarked !== undefined)
          request.report(unmarkedWarning(published.unmarked));
        return { ok: true };
      }
      progress.interrupted();
      await rm2(temp, { force: true });
      return published;
    }
    lastError = fetched.ok ? "downloaded file does not match the published checksum" : fetched.message;
    progress.interrupted();
    await rm2(temp, { force: true });
    if (attempt < MAX_ATTEMPTS) {
      request.report(`opscanvas: fetching the binary failed (${lastError}), retrying...
`);
      await delay(RETRY_BASE_MS * 2 ** (attempt - 1));
    }
  }
  return {
    ok: false,
    message: `could not fetch ${url} after ${String(MAX_ATTEMPTS)} attempts: ${lastError}`
  };
}

// packages/launcher/src/platform-package.ts
var MAIN_PACKAGE = "@therealopscanvas/opscanvas";
function platformPackageName(platform, arch) {
  return `${MAIN_PACKAGE}-${platform}-${arch}`;
}
function binaryName(platform) {
  return platform === "win32" ? "opscanvas.exe" : "opscanvas";
}
function binaryKey(platform, arch) {
  return `${platform}-${arch}`;
}

// packages/launcher/src/resolve.ts
import { join as join3 } from "node:path";
function platformsIn(supported) {
  return supported.map((name) => name.slice(`${MAIN_PACKAGE}-`.length)).join(", ");
}
function resolveBinary({
  platform,
  arch,
  locate,
  exists,
  supported
}) {
  const packageName = platformPackageName(platform, arch);
  if (!supported.includes(packageName)) {
    return {
      ok: false,
      message: `OpsCanvas does not ship a binary for ${platform}-${arch}. It ships for ${platformsIn(supported)}.`
    };
  }
  const directory = locate(packageName);
  if (directory === null) {
    return {
      ok: false,
      message: `${packageName} is not installed, so there is no binary to run. It is an optional dependency, which npm skips silently when it cannot fetch one: check that @opscanvas resolves to https://npm.pkg.github.com in your .npmrc, then reinstall.`
    };
  }
  const path = join3(directory, "bin", binaryName(platform));
  if (!exists(path)) {
    return {
      ok: false,
      message: `${packageName} is installed but holds no binary at ${path}. Reinstalling is the fix; a package that resolves and carries nothing is a partial download rather than a supported state.`
    };
  }
  return { ok: true, value: { packageName, path } };
}

// packages/launcher/src/resolve-public.ts
import { join as join4 } from "node:path";
function platformsIn2(manifest) {
  return Object.keys(manifest).join(", ");
}
function resolvePublicBinary({
  platform,
  arch,
  version,
  cacheRoot,
  manifest
}) {
  const key = binaryKey(platform, arch);
  const entry = manifest[key];
  if (entry === undefined) {
    return {
      ok: false,
      message: `OpsCanvas does not ship a binary for ${platform}-${arch}. It ships for ${platformsIn2(manifest)}.`
    };
  }
  return {
    ok: true,
    value: {
      destination: join4(cacheRoot, version, arch, "bin", binaryName(platform)),
      entry
    }
  };
}

// packages/launcher/src/index.ts
function readManifest(manifestPath) {
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf8"));
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}
function supportedPlatforms(manifest) {
  return manifest.optionalDependencies === undefined ? [] : Object.keys(manifest.optionalDependencies);
}
function locate(moduleUrl) {
  const require2 = createRequire(moduleUrl);
  return (specifier) => {
    try {
      return dirname3(require2.resolve(`${specifier}/package.json`));
    } catch {
      return null;
    }
  };
}
function webBundleOf(binaryPath) {
  return join5(dirname3(binaryPath), "..", "dist", "web");
}
async function findBinary(environment, report) {
  const manifest = readManifest(environment.manifestPath);
  const version = manifest.version;
  if (version === undefined || version === "") {
    return {
      ok: false,
      message: `${environment.manifestPath} carries no version, so there is nowhere to cache the resolved binary.`
    };
  }
  const cache = cacheRoot({ platform: environment.platform, env: processEnvironment() });
  if (!cache.ok)
    return { ok: false, message: cache.message };
  if (manifest.opscanvasBinaries !== undefined) {
    const resolved = resolvePublicBinary({
      platform: environment.platform,
      arch: environment.arch,
      version,
      cacheRoot: cache.value,
      manifest: manifest.opscanvasBinaries
    });
    if (!resolved.ok)
      return resolved;
    const fetched = await ensureBinary({
      url: resolved.value.entry.url,
      sha256: resolved.value.entry.sha256,
      destination: resolved.value.destination,
      env: processEnvironment(),
      report,
      reportWidth: process.stderr.isTTY ? process.stderr.columns || 80 : null
    });
    if (!fetched.ok)
      return { ok: false, message: fetched.message };
    await ensureCachedCopy({
      source: join5(dirname3(environment.manifestPath), "dist", "web"),
      destination: webBundleOf(resolved.value.destination)
    });
    return {
      ok: true,
      value: {
        packageName: `opscanvas (${environment.platform}-${environment.arch})`,
        path: resolved.value.destination
      }
    };
  }
  const resolved = resolveBinary({
    platform: environment.platform,
    arch: environment.arch,
    locate: locate(environment.moduleUrl),
    exists: existsSync3,
    supported: supportedPlatforms(manifest)
  });
  if (!resolved.ok)
    return resolved;
  const destination = join5(cache.value, version, environment.arch, "bin", binaryName(environment.platform));
  await Promise.all([
    ensureCachedCopy({
      source: resolved.value.path,
      destination,
      executable: true
    }),
    ensureCachedCopy({
      source: webBundleOf(resolved.value.path),
      destination: webBundleOf(destination)
    })
  ]);
  return {
    ok: true,
    value: { packageName: resolved.value.packageName, path: destination }
  };
}
async function clearCacheAfterUninstall(environment, report) {
  const cache = cacheRoot({ platform: environment.platform, env: processEnvironment() });
  if (!cache.ok)
    return;
  try {
    await rm3(cache.value, { recursive: true, force: true });
    report(`opscanvas: cache cleared, at ${cache.value}
`);
  } catch (cause) {
    report(`opscanvas: could not clear the cache at ${cache.value}: ${String(cause)}
`);
  }
}
async function execute(environment, args, report) {
  try {
    const found = await findBinary(environment, report);
    if (!found.ok) {
      report(`opscanvas: ${found.message}
`);
      return 1;
    }
    const manifest = readManifest(environment.manifestPath);
    const childEnv = manifest.name === undefined ? processEnvironment() : { ...processEnvironment(), OPERATOR_MAIN_PACKAGE_NAME: manifest.name };
    const finished = spawnSync(found.value.path, [...args], {
      stdio: "inherit",
      env: childEnv
    });
    if (finished.error !== undefined) {
      report(`opscanvas: could not run ${found.value.path}: ${finished.error.message}
`);
      return 1;
    }
    const status = finished.status ?? 1;
    if (args[0] === "uninstall" && status === 0)
      await clearCacheAfterUninstall(environment, report);
    return status;
  } catch (cause) {
    report(`opscanvas: ${String(cause)}
`);
    return 1;
  }
}
async function cli(environment, argv, report) {
  return execute(environment, argv, report);
}
export {
  MAIN_PACKAGE,
  binaryName,
  cacheRoot,
  cli,
  execute,
  findBinary,
  platformPackageName,
  resolveBinary,
  resolvePublicBinary
};
