#!/usr/bin/env node
import { formatSnapshot, parseRepo } from "./format.js";

const input = process.argv[2];
if (!input || input === "-h" || input === "--help") {
  console.log("Usage: repo-health owner/repo");
  process.exit(input ? 0 : 1);
}

const repo = parseRepo(input);
if (!repo) {
  console.error("Expected owner/repo or a GitHub repository URL.");
  process.exit(1);
}

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "repo-health",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

const base = `https://api.github.com/repos/${repo.owner}/${repo.name}`;
const info = await getJson(base);
if (!info) {
  console.error(`Repository not found: ${repo.owner}/${repo.name}`);
  process.exit(1);
}
const release = await getJson(`${base}/releases/latest`);
console.log(formatSnapshot(info, release));
