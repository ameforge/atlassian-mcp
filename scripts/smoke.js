import assert from "node:assert/strict";
import {execFileSync, spawnSync} from "node:child_process";
import {mkdtempSync, readFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, resolve} from "node:path";

const tarball = resolve(process.argv[2]);
// Outside the repo, so a dependency missing from the bundle cannot resolve from the workspace.
const dir = mkdtempSync(join(tmpdir(), "smoke-"));
const shell = process.platform === "win32";
execFileSync("npm", ["install", "--prefix", dir, tarball], {
  shell,
  stdio: "inherit",
});

const readJson = (...path) =>
  JSON.parse(readFileSync(join(dir, ...path), "utf8"));
const [name] = Object.keys(readJson("package.json").dependencies);
const {bin, version} = readJson("node_modules", name, "package.json");
const [command] = Object.keys(bin);

const messages = [
  {
    id: 1,
    method: "initialize",
    params: {
      capabilities: {},
      clientInfo: {name: "smoke", version: "0"},
      protocolVersion: "2025-06-18",
    },
  },
  {method: "notifications/initialized"},
  {id: 2, method: "tools/list"},
];
const {error, stderr, stdout} = spawnSync(
  join(dir, "node_modules", ".bin", command),
  {
    encoding: "utf8",
    // The atlassian package registers its Bitbucket tools only when this is set.
    env: {...process.env, BITBUCKET_API_TOKEN: "smoke"},
    input: messages
      .map((m) => `${JSON.stringify({jsonrpc: "2.0", ...m})}\n`)
      .join(""),
    shell,
    timeout: 30_000,
  },
);
if (error) throw error;

const replies = stdout
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));
const result = (id) => replies.find((r) => r.id === id)?.result;
assert.equal(result(1)?.serverInfo.version, version, stderr);
// usage_report is always there, so one tool alone means no product registered.
const count = result(2)?.tools.length ?? 0;
assert.ok(count > 1, `${name} lists ${count} tools\n${stderr}`);
console.log(`${name}@${version} starts and lists ${count} tools`);
