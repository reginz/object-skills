import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import {
  ring,
  loft,
  binarySTL,
} from "../skills/object-configurator/assets/loft.mjs";

const checker = fileURLToPath(
  new URL("../skills/object-preflight/scripts/check_stl.py", import.meta.url),
);
const dir = mkdtempSync(join(tmpdir(), "object-skills-"));
const files = [];
function check(mesh, expected) {
  const bytes = binarySTL(mesh);
  assert.equal(bytes.length, 84 + 50 * mesh.faces.length);
  if (expected) assert.ok(Math.abs(mesh.volume / expected - 1) < 0.001);
  const path = join(dir, files.length + ".stl");
  writeFileSync(path, bytes);
  files.push(path);
}
try {
  for (const r of [9, 10, 25]) {
    check(
      loft([[[0, 0, 0]], ring(r, 0), ring(r, 20), [[0, 0, 20]]]),
      Math.PI * r * r * 20,
    );
    check(
      loft([ring(r, 0), ring(r, 20), ring(r - 2, 20), ring(r - 2, 0)], true),
      Math.PI * 20 * (r * r - (r - 2) ** 2),
    );
    for (const b of [0.05, 0.15, 0.27]) {
      const band = Array.from({ length: 31 }, (_, i) => {
        const t = ((i + 1) * Math.PI) / 32;
        return ring(
          (a) => r * Math.sin(t) * (1 + b * Math.sin(5 * a) * Math.sin(t) ** 2),
          -8 * Math.cos(t),
          120,
        );
      });
      check(loft([[[0, 0, -8]], ...band, [[0, 0, 8]]]));
    }
  }
  assert.throws(() => loft([ring(3, 0), ring(3, 0), ring(4, 8)], true));
  assert.throws(() =>
    loft([[[0, 0, 0]], ring(1, 0), ring(1, 2, 8), [[0, 0, 2]]]),
  );
  assert.throws(() => ring(-3, 0));
  const run = (...args) =>
    spawnSync("python3", [checker, ...args], { encoding: "utf8" });
  const result = run(...files);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.equal(result.stdout.match(/PASS basic/g).length, 15);
  assert.match(result.stdout, /18 × 18 × 20 file units/);
  const bad = join(dir, "open.stl");
  writeFileSync(
    bad,
    "solid open\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 1 0 0\nvertex 0 1 0\nendloop\nendfacet\nendsolid open\n",
  );
  const failure = run(bad);
  assert.equal(failure.status, 1);
  assert.match(failure.stdout, /open edges=3/);
  console.log(
    "15 binary exports passed. Three invalid shapes and one open ASCII mesh rejected.",
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
