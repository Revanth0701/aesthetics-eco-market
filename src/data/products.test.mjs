import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

test("adds exactly 20 distinct products without removing the original 91", () => {
  const source = readFileSync(new URL("./products.ts", import.meta.url), "utf8");
  const ids = [...source.matchAll(/\bid: "(\d+)"/g)].map(match => match[1]);
  const names = [...source.matchAll(/\bname: "([^"]+)"/g)].map(match => match[1]);
  const additions = ids.filter(id => Number(id) >= 92);
  assert.equal(additions.length, 20);
  assert.equal(ids.length, 111);
  assert.equal(new Set(ids).size, 111);
  assert.equal(new Set(names).size, 111);
  assert.deepEqual(additions, Array.from({ length: 20 }, (_, index) => String(index + 92)));
});