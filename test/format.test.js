import test from "node:test";
import assert from "node:assert/strict";
import { formatSnapshot, parseRepo } from "../src/format.js";

test("parses owner/repo and github urls", () => {
  assert.deepEqual(parseRepo("nodejs/node"), { owner: "nodejs", name: "node" });
  assert.deepEqual(parseRepo("https://github.com/nodejs/node.git"), { owner: "nodejs", name: "node" });
  assert.equal(parseRepo("not a repo"), null);
});

test("formats a snapshot without inventing a release", () => {
  const text = formatSnapshot({
    full_name: "demo/tool",
    stargazers_count: 3,
    forks_count: 1,
    subscribers_count: 2,
    open_issues_count: 0,
    default_branch: "main",
    pushed_at: "2026-12-14T00:00:00Z",
    license: { spdx_id: "MIT" },
    archived: false,
  }, null);
  assert.match(text, /stars: 3/);
  assert.match(text, /latest release: none/);
});
