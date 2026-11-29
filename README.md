# dsh-vertal-run

[Vertal Run](https://vertalrun.com) for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness):
run Python, JavaScript, Bash, Go and Rust in isolated cloud sandboxes from your agent.

This package is a DSH bundle. Its `cordis.patch.yml` mounts:

- `@deepseek-ai/dsh-mcp-client`, connected to the hosted Vertal Run MCP server at
  `https://vertalrun.com/mcp`. Tools appear as `mcp__vertalrun__run_code`, `mcp__vertalrun__get_execution`,
  `mcp__vertalrun__list_languages` and `mcp__vertalrun__get_usage`.
- This package's `index.js`, which mounts `@deepseek-ai/dsh-skill-filesystem` with the packaged
  `vertal-run` skill (when to use the tools and their limits).

## Install

```sh
npx @deepseek-ai/dsh plugin --profile web add github:kuboprotocol/dsh-vertal-run
```

On first use a browser window opens to sign in to Vertal Run (OAuth 2.1 with PKCE, through the pinned
`mcp-remote@0.1.38` bridge, because the native Streamable HTTP transport does not run MCP OAuth yet).
A free account gives 100 runs a day.

### Prefer an API key?

Create a key in the [Vertal Run dashboard](https://vertalrun.com/dashboard/), put it in `~/.dsh/.env` as
`VERTAL_RUN_API_KEY=kubo_sk_...`, and override the row in `~/.dsh/profiles/web/cordis.patch.yml`:

```yaml
- id: vertal-run-mcp
  config:
    transport: streamable-http
    serverName: vertalrun
    url: https://vertalrun.com/mcp
    headers:
      Authorization: !!js "'Bearer ' + process.env.VERTAL_RUN_API_KEY"
```

## Requirements

- Node.js 20.19 or newer.
- Network access for `npx` to run `mcp-remote` (OAuth mode only).

## License

MIT
