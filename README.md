# repo-health

A small command-line tool that prints a public health snapshot for a GitHub repository.

It uses the public GitHub REST API and does not need a token for public repositories.

## What it reports

- stars, forks, watchers, open issues
- default branch and last push time
- license
- whether the repository is archived
- latest release tag, if any

## Usage

```bash
node src/cli.js owner/repo
```

Example:

```bash
node src/cli.js nodejs/node
```

Optional token, only if you want a higher API rate limit:

```bash
GITHUB_TOKEN=... node src/cli.js owner/repo
```

## License

MIT
