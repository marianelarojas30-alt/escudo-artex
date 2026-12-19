> © 2026 Marianela Bourgault. Methods kept private. Results shown. Sole author.

# Sentinel (escudo-artex) — Robustness & Cybersecurity Evidence

**Built to the requirements of EU AI Act Article 15 (accuracy, robustness and cybersecurity) and the technical‑documentation structure of Annex IV**, and cross‑walked to OWASP, NIST, MITRE ATLAS, ISO/IEC, and the published evaluation practices of the major AI labs (Anthropic, OpenAI, NVIDIA).

This is self‑produced technical evidence — not a notified‑body conformity assessment. The EU harmonised standards (CEN‑CENELEC JTC 21) are still in development; "built to the requirements of" means the Regulation's own text, not a certificate I do not hold. Every number below is **measured**, never estimated. The behaviour is verifiable by running the test suite; what is **not** published is *how* the tool decides — the engine ships encrypted. Results are shown; the method is kept private.

## 1. Intended purpose (Annex IV §1)

A defensive web security tool for site owners. It detects suspicious automated scanning and keeps a protected area behind a labyrinth for anything that cannot present a valid pass. Node, zero dependencies.

## 2. The honest thesis

A security control whose secret is public is no control. The red team forged a valid pass with the repo's public placeholder secret; the fix makes the whole thing fail closed — with no real secret, no pass is issued or accepted and the protected routes stay closed for everyone.

## 3. Results — measured (Annex IV §2–§3; EU AI Act Art. 15)

| Metric | Result | Honest reading |
|---|---:|---|
| Red-team battery (forged pass, path tricks), reproduced & pinned | **29 cases** | The forged-pass critical is pinned as a permanent regression. |
| Critical fixed fail-closed | **1** | A pass forged with the public placeholder secret → rejected; crear-pase with the public secret → throws. |
| Path-normalisation attacks closed | **yes** | Resolves ../, scheme://host prefix, NUL bytes and double-encoding; the evaluator never throws. |
| Test suite | **60/60 passing, 0 failing** | Zero runtime dependencies; built in layers; fails closed. |

Each reproduced attack is pinned as a permanent regression test, so the same break cannot return.

## 4. Standards cross‑walk

| Framework | Where escudo-artex maps |
|---|---|
| **EU AI Act Art. 15** | Robustness + cybersecurity against automated scanning/scraping, forged-credential access, third-party exploitation of a vulnerability — resilience to third parties exploiting the system's vulnerabilities. |
| **EU AI Act Annex IV / Art. 11** | This document follows the Annex IV technical‑documentation structure. |
| **EU AI Act Art. 9** | Red‑team findings are reproduced, fixed fail‑closed, and pinned — a running risk‑management loop. |
| **OWASP** | OWASP Top 10 for Agentic Applications (tool/credential misuse), LLM01. |
| **NIST** | AI RMF 1.0 / AI 600‑1 — Measure & Manage (measured adversarial testing + mitigation). |
| **MITRE ATLAS** | Reconnaissance, Valid Accounts (forged pass), Defense Evasion. |
| **ISO/IEC** | 42001 (AI management system), 24029 (robustness), 23894 (AI risk) — practices mirrored. |
| **Anthropic / OpenAI / NVIDIA** | Evaluation practice: measured results, false‑alarm honesty, an own red team, and a reproducible test suite. |

## 5. Limitations, stated plainly (Annex IV §3; Art. 13 transparency)

- A pass can only be issued with a real secret (ESCUDO_SECRETO or a private pack); without one the protected routes are closed to everyone — correct fail-closed behaviour, but a secret must be set.
- It raises the cost of automated scanning; it is not a claim to identify every bot.

## 6. How the numbers were produced

The full test suite — **60/60 passing, with 29 red‑team cases pinned as permanent regressions** — runs in the private source repository; every reproduced attack is kept as a test so the same break cannot return. This published repository ships the **armored engine only** (no `lib/`, no test sources), so the method cannot be read; the tool's behaviour is exercisable directly against the published binary using the examples in the README. Methods kept private. Results shown.

Methods kept private. Results shown. Attacked by my own red team — I found and fixed real bugs before you ever ran it.
