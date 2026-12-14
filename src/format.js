export function parseRepo(input) {
  const text = String(input).trim().replace(/\.git$/, "");
  const url = text.match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  if (url) return { owner: url[1], name: url[2] };
  const pair = text.match(/^([^/\s]+)\/([^/\s]+)$/);
  if (pair) return { owner: pair[1], name: pair[2] };
  return null;
}

export function formatSnapshot(info, release) {
  const lines = [
    `${info.full_name}`,
    `stars: ${info.stargazers_count}`,
    `forks: ${info.forks_count}`,
    `watchers: ${info.subscribers_count ?? info.watchers_count}`,
    `open issues: ${info.open_issues_count}`,
    `default branch: ${info.default_branch}`,
    `last push: ${info.pushed_at ?? "unknown"}`,
    `license: ${info.license?.spdx_id ?? "none"}`,
    `archived: ${info.archived ? "yes" : "no"}`,
    `latest release: ${release?.tag_name ?? "none"}`,
  ];
  return lines.join("\n");
}
