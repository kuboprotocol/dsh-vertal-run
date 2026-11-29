---
name: vertal-run
description: Run code in an isolated Vertal Run cloud sandbox (Python, JavaScript, Bash, Go, Rust) with the mcp__vertalrun__* tools, instead of on the user's machine, and read stdout, stderr and the exit code.
---

# Vertal Run

Use the Vertal Run tools when the user wants code executed safely away from their machine: checking a
calculation, testing a snippet, reproducing an error, or running untrusted code.

Tools (registered by this bundle as `mcp__vertalrun__<tool>`):

- `run_code` — `code` (required), `language` (`python` by default; see `list_languages`), `timeout_s`.
  Returns `id`, `status` (`succeeded`, `failed`, `timeout`, `error`), `stdout`, `stderr`, `exit_code`,
  `duration_ms`, `truncated`.
- `get_execution` — `execution_id` (`exe_...`) of an earlier run; results are kept 30 days.
- `list_languages` — languages this server runs.
- `get_usage` — plan, today's executions and sandbox seconds, and the plan limits.

Rules:

1. Each call starts from a clean sandbox. Nothing persists between calls and there is no stdin: put all
   input inside the program and print what you need back.
2. Sandboxes have no network access. Do not try to download packages or fetch URLs; use the standard library.
3. A `failed` status is a normal result: read `stderr` and `exit_code` and explain or fix the program.
4. Every run counts against the account's daily quota (Free: 100 runs a day, 10 s each; Pro: 10,000, 60 s).
   Call `get_usage` before long batches, and do not loop on a failing program.
5. Do not use Vertal Run for servers or background jobs: a run ends when its timeout does.
