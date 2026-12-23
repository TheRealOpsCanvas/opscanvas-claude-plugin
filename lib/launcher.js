// config/environment.mjs
function processEnvironment() {
  return process.env;
}
function declaredEnvironmentValue(environment, name) {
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
    const localAppData = declaredEnvironmentValue(env, "LOCALAPPDATA");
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
  const home = declaredEnvironmentValue(env, "HOME");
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
  const xdg = declaredEnvironmentValue(env, "XDG_CACHE_HOME");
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
  const override = declaredEnvironmentValue(env, "OPERATOR_BINARY_BASE_URL");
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
  const raw = protocol === "https:" ? declaredEnvironmentValue(env, "HTTPS_PROXY") ?? declaredEnvironmentValue(env, "https_proxy") : declaredEnvironmentValue(env, "HTTP_PROXY") ?? declaredEnvironmentValue(env, "http_proxy");
  if (raw === undefined || raw === "")
    return null;
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}
function bypassesProxy(host, env) {
  const noProxy = declaredEnvironmentValue(env, "NO_PROXY") ?? declaredEnvironmentValue(env, "no_proxy") ?? "";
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
