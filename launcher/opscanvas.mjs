#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { cli } from "../lib/launcher.js";

process.exitCode = await cli(
  {
  moduleUrl: import.meta.url,
  manifestPath: fileURLToPath(new URL("../package.json", import.meta.url)),
  platform: process.platform,
  arch: process.arch,
},
  process.argv.slice(2),
  (text) => process.stderr.write(text),
);
