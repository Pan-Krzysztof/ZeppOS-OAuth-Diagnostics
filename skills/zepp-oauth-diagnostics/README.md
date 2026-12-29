# Zepp OAuth Diagnostics

[Polski](README.pl.md) · [MIT](LICENSE)

Free offline Agent Skill for ZeppOS-OAuth-Diagnostics 0.1.0. Compare filtered reports, reason about PKCE and HTTP failures and plan follow-up checks. A watch is optional for simulations and manual classifications. Rendering and actual callbacks require separate device tests.

## Install

Copy this entire folder as `zepp-oauth-diagnostics` into your agent's skills directory, e.g. `~/.agents/skills/` for Codex or `~/.claude/skills/` for Claude Code. Reload the agent and select the skill by name. These are installation suggestions. Client compatibility has not been tested. For CLI-only use, just enter the copied folder. Use Node.js 26, with no package installation.

## Local first

Run the filter yourself in a private local terminal before involving AI. Keep input outside agent workspaces. Only share the resulting filtered JSON after reviewing it. Never paste OAuth URLs, codes, tokens, secrets, state, nonce, verifier values, QR codes, account information or environment contents. Do not enter these into the CLI either. No network or login is required. The filter cannot recall data already sent to a model.

```sh
node scripts/analiza.mjs synthetic examples/raport.json
node scripts/analiza.mjs synthetic examples/400.json examples/401.json
```

Manual input example (synthetic)
```json
{"manual":1,"http":400,"reason":"missing_client_id","trial":"1"}
```

The second command produces this entry in changes
```json
{"from":1,"to":2,"fields":["http","reason","trial"]}
```

For real cases replace synthetic with report for the app's filtered JSON (schema 1, version 0.1.0, trex3pro-48mm), manual for human classifications or historical for earlier observations. Replace paths with 1–20 local JSON files, each a single flat object up to 4096 bytes in UTF-8. Use one source per batch. For older versions classify HTTP observations manually and use historical. No legacy app schemas are accepted.

Manual fields are mandatory. Use manual number 1, http number 400 or 401, reason missing_client_id, invalid_client or unknown, and trial string 1–4 or unknown. The app format is illustrated in [the fixture](examples/raport.json). For invalid or not_tested requests omit all nine fields after refresh. Order does not matter.

Redirect stdout to a new private file to save the JSON report. Results contain observations, hypotheses and next steps. Consecutive rows are compared by field. Null means different formats. REJECTED on stderr with exit 1 suppresses the entire batch. Check spelling, types, version and [allowed values](scripts/walidacja.mjs) locally. Never send rejected files.

## Test and interpret

Run `node --test tests/*.mjs` in the copied folder. Use synthetic data only. Ask the agent to compare the bundled examples and separate evidence from hypotheses. See [interpretation rules](references/diagnostics.md). Presence is not verification, callback delivery does not prove login and S256 detection does not prove platform support. Historical results cannot confirm 0.1.0. The tool performs no token operations.
