# 218 build report (byte-golf-reverse-line)

- status: DONE (build only). bundle / kit check / submit = ticket 219
- **build commit (submit this SHA): 3bd866ddfec328f953d24e831e2cb34f2773b4bc** — tree = main.ts, LICENSE only
- this report is added in a later commit; submitting branch HEAD would add it to the size count
- credentials: ~/claude-queue/.makefun/credentials exists (not opened). node v22.18.0, gh shin9898
- account_wallet: not checked here; 219 confirms via kit check

## requirements / kit (2026-12-25 03:15Z)
- status open, entry_fee null, entries_close 2026-12-28T11:00Z, harness program/v1
- bundle_sha256: kit.json 03a9fbea6b892502a9e6c435583e9ed37d10ffa63d24578e2fb3bc621e7b6ab4 = site escrow.hashes.rules_sha256 -> MATCH
- kit tarball sha256 f4245559...c85a9 (= header x-kit-tarball-sha256)
- readme_template: null; check repo_readme applies=false -> no README (README would count)
- check repo_about applies: GitHub About (bounty homepage + topic makefun) must be set before submit (219)

## size model -> what ships
- competition.yaml size.count compressed-all-files v1, no starter: every file + path at the submitted commit counts
- so README.md and this report are removed from the build tree; LICENSE = `SPDX-License-Identifier: MIT` (license_osi accepts the SPDX line)
- measured with harness sim/size-model.ts compressedSizeMilli: total 101.468 (main.ts 422 B, LICENSE 29 B); first draft was 139.222; git archive|gzip -9 = 506 B
- chosen: plain code in the primer's style (import line, whole words); no packing/obfuscation

## I/O format (RULES.txt, not the brief's stdin/stdout)
- read the one file in $MAKEFUN_INPUT_DIR (fallback /input), write $MAKEFUN_OUTPUT_DIR/<id>.out
- grader docker/k8s drivers set both vars (harness grader/sandbox/docker.ts containerMountEnv), so no output fallback
- out name = name.replace('in','out'); ids are ex1/ex2/p01-p03 and hidden f01-f14
- split on LF only, drop last piece if empty, reverse each line by code point ([...line]), LF after every line

## verification (node 22.18, MAKEFUN_* env)
- kit examples ex1 ex2 p01 p02 p03: all PASS (byte compare)
- 18 own cases vs Python code-point oracle: all PASS, exit 0 — empty(0B -> 0B), "\n", 1 line +/- LF, multi +/- LF,
  empty lines, "a\n\n", 1500 LFs, CR/CRLF, BOM first, Japanese, emoji/ZWJ/flag/combining/U+1D400, NBSP/U+3000,
  random mix 3000 lines, 10MB one line 0.45s, 10MB many lines 0.33s, 1M short lines 0.44s

## entrypoint writing (R11)
- main.ts written only by Write then Edit (2 steps per version), never shown by cat/readback before writing
