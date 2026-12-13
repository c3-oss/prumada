import assert from "node:assert/strict"
import { readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { calls, cups, receivers } from "../lib/voices.ts"

const base = process.env.NEXT_PUBLIC_BASE_PATH
assert.equal(base, "/prumada")
const index = readFileSync("out/index.html", "utf8")
assert.match(index, /Edifício Véspera/)
assert.match(index, /class="primary opening"/)

function asset(url) {
  assert.ok(url.startsWith(base + "/"), url)
  const file = join("out", url.slice(base.length).split("?")[0])
  assert.ok(statSync(file).size > 0, file)
  return file
}

for (const [, url] of index.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const file = asset(url)
  if (file.endsWith(".css")) {
    for (const [, path] of readFileSync(file, "utf8").matchAll(/url\(["']?([^"')]+)["']?\)/g)) asset(path)
  }
}

for (const prefix of ["", "pt-"]) {
  for (const i of receivers.keys()) asset(base + "/sound/" + prefix + i + ".mp3")
  for (const i of [...calls, ...cups].keys()) asset(base + "/sound/" + prefix + "line" + i + ".mp3")
}
