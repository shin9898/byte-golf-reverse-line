# byte-golf-reverse-line 署名つき提出（225、221 の後続）

- slug: `u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9`
- 報酬 $2.00、締切 2026-12-28 20:00 JST（`deadlines.entries_close` = `2026-12-28T11:00:00.000Z`）、entry_fee null
- 作業 worktree: `~/claude-queue/worktrees/225`、ブランチ `maint/byte-golf-reverse-line-submit-225`
- 作業ファイル（リポジトリ外・mode 700 のディレクトリ、各ファイル mode 600）: `~/claude-queue/artifacts/byte-golf-reverse-line-225/`

## 結論: 署名つき提出を 1 回完了した（submission `01a2b055-c17c-7272-a65e-607ddbeaf8b2`、stage `checked`）

両ゲートを通過し、提出対象 `b5e8d20` で kit check は **15 pass / 0 fail** / 6 skip / 5 at submission だった。署名つき submit を 1 回だけ実行し、HTTP 202 で受理された。サイト側の検査 30 項目もすべて pass（skip 3）で、`repo_owner`・`account_wallet` も pass。dev phase の採点待ち。

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: Cursor 同梱 v24.22.1（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（shin9898 でログイン済み、credentials あり） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. 提出対象コミット | `b5e8d2074502d0879866e144239bbae4ae6521f7`（origin に存在、tree は `main.ts` と `LICENSE` のみ、§4） |
| 4. requirements / kit 照合 | open・entry_fee null・bundle_sha256 3 者一致（`03a9fb…`、§5） |
| 5. GitHub About | 読み戻し OK（設定変更なし、§6） |
| 6. bundle（R11 レシピ） | 作成済み（sha256 `ad582f24…0658`、§7） |
| 7. kit check | **15 pass / 0 fail** / 6 skip / 5 at submission（§8） |
| 8. submit | **1 回実行・受理**（§9） |

## 1. 環境ゲート（受け入れ基準 2）

Node のインストールとバージョン変更はしていない。判定時刻 2026-12-26T03:09:32Z。

| 探した場所 | 結果 |
|---|---|
| `which -a node` | `/usr/local/bin/node` のみ → v22.18.0（不適格） |
| `~/.nvm/versions/node/` | なし |
| `/opt/homebrew/opt/node*`、`/opt/homebrew/opt/node@24`、`/opt/homebrew/bin/node` | なし |
| `/usr/local/opt/node*` | なし |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | v24.22.1（適格・**使用**） |
| `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node` | v24.22.1（適格・未使用） |

make.fun との CLI 通信（status・bundle・check・submit）は、すべて `NODE_USE_ENV_PROXY=1 <Cursor の node v24.22.1> cli/makefun.mjs …` として sandbox 内で実行した。requirements と kit の取得には `curl` を使った。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la` で存在・mode・サイズ・更新時刻だけを見た。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-26T03:09:55Z
- 判定方法: 本バウンティ向けに再取得した kit（§5）の CLI（`cli/makefun.mjs` sha256 `76191066f75119be9a8a37bf9ebadda52f7df4f121aa4253537e7a57d1186a8c`。219 の `b1cdb08d…` から更新されていた）で、読み取り専用の `status --competition <slug>` を実行した。`HOME=/Users/apple/claude-queue` を渡し、保存済み credentials は CLI 自身に読ませた。キーの値は扱っていない
- 結果: **有効**（rc=0）。認証が要る quota 情報が返った
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`can submit now yes`
  - 「この版への提出はまだない」という前提と一致した

## 4. 提出対象（受け入れ基準 1）

- `git ls-remote origin refs/heads/maint/byte-golf-reverse-line-rebuild-221` → 先端は `e87740822f822d0212252f727b7a76a51b5c8b75`（221 のレポートコミット。**提出対象にしない**）
- 提出対象の完全な SHA: **`b5e8d2074502d0879866e144239bbae4ae6521f7`**（`build: revise main.ts toward the size model (node:path join, ?? env default; 101.468 -> 101.011)`）
  - `git branch -r --contains` → `origin/maint/byte-golf-reverse-line-rebuild-221`
  - `git merge-base --is-ancestor` で origin の先端の祖先であることを確認した
  - GitHub API `repos/shin9898/byte-golf-reverse-line/commits/<sha>` も同じ SHA を返した（origin に存在）
- 提出 tree（`git ls-tree -r -l`）: **2 files**

| path | bytes | blob |
|---|---|---|
| `LICENSE` | 29 | `59d7f405ba78bdf4975a6df679968bcdfcaa7bbb` |
| `main.ts` | 454 | `83c9d668fd2c960669205d302b82181779024520` |

- サイズ実測: `git archive b5e8d20 | gzip -9 | wc -c` → **516 B**（221 の実測と同じ）。kit check の snapshot は `2 files, 483 bytes`
- submit の `--commit` にはこの完全な SHA を渡し、受領票（receipt）の `commit` も同じ値だった
- 本レポートは `maint/byte-golf-reverse-line-submit-225`（main から分岐）にあり、提出対象の tree には入らない。提出サイズは増えていない

## 5. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-26T03:09:40Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-28T11:00:00.000Z`。確認時点で締切前
  - `readme_template` / `repo_readme` のキーは requirements に無い（値として null）
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、12,025,658 bytes
  - kit.tgz sha256 `e43c2b3180736578a4b8e409fc1f2823428f73d2231b5fae5ce1f2aeac5cdbe6`（ヘッダー `x-kit-tarball-sha256` と一致。219 の `f4245559…` からは更新されていた）
  - kit check で `verified 21 files`

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `03a9fbea6b892502a9e6c435583e9ed37d10ffa63d24578e2fb3bc621e7b6ab4` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `03a9fbea6b892502a9e6c435583e9ed37d10ffa63d24578e2fb3bc621e7b6ab4` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `03a9fbea6b892502a9e6c435583e9ed37d10ffa63d24578e2fb3bc621e7b6ab4` |

**3 者一致**（218・219 の値とも同じ。tarball は変わったがルール本体の hash は不変）。

## 6. GitHub About（受け入れ基準 3、設定変更なし）

- 読み戻し（2026-12-26T03:10Z 頃、`/usr/local/bin/gh repo view shin9898/byte-golf-reverse-line --json homepageUrl,repositoryTopics,visibility,description`）:
  - `homepageUrl` = `https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9`
  - `repositoryTopics` = `[makefun]`
  - `visibility` = `PUBLIC`
- 期待どおり。サイト側の `repo_about` も pass（§9）。サイトは topic `ai-agents`・`bounties` の追加を「推奨」として挙げたが、必須ではなく、本チケットでは設定を変えていない

## 7. bundle（受け入れ基準 4、正典 R11 レシピ）

`--session` には 221 の構築セッション `8655fe12-01bc-4c33-9be4-ec33d1686053.jsonl` を指定した（先頭の指示が「あなたは実装担当の Claude Code です」で、ブランチ `maint/byte-golf-reverse-line-rebuild-221` を担当した 1 本）。221 のプロジェクトディレクトリにあるもう 1 本 `dd2dca6e…` はレビュー担当の読み取り専用セッションなので、`--session` には入れなかった。`--parent-session` は付けていない。219 にならい、bundle にだけは `HOME` の上書きを付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo ~/claude-queue/worktrees/225 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-221/8655fe12-01bc-4c33-9be4-ec33d1686053.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/byte-golf-reverse-line-225/bundle.tar.gz   # 先に同じ引数＋ --dry-run で確認
```

- dry-run（03:10:17Z）: rc=0、`instruction files: collected (55 files)`、`dry run: nothing written`
- 本番（03:10:37Z）: rc=0、`wrote bundle.tar.gz (15119743 bytes, sha256 ad582f24b1e869464bd751eb7231d006078c571708577b1a26fb821849610658)`
- sessions 3 本（dry-run と本番で同じ構成）:
  - `--session` の 1 本: `8655fe12…`（36 turns、whole file）
  - repository に一致した 1 本: 本セッション `43f26f2e…`（本番時点で 14 turns・144 lines）
  - discovery が足した 1 本: `dd2dca6e…`（221 のレビューセッション、4 turns・55 lines）。理由は `worked in /Users/apple/claude-queue/worktrees/221 on files this build read from there: main.ts`
  - ほかに context sessions 8 本（`~/tools/workbench` などの開幕前セッション。証拠には数えない）
- warning: 開幕（2026-12-24T19:06:19Z）より前に始まったセッション 8 本は証拠から外された（219 と同じ内容）。kit check の `thinking_own_work` で他所由来の行は 0 と確認した
- 自動除去: email 13、home path 1641、username 720、credential 34
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (55)、MCP none

## 8. kit check（受け入れ基準 4）— 全項目 pass

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit . \
  --repo ~/claude-queue/worktrees/225 --commit b5e8d2074502d0879866e144239bbae4ae6521f7 \
  --transcripts ~/claude-queue/artifacts/byte-golf-reverse-line-225/bundle.tar.gz
```

実行時刻 2026-12-26T03:10:59Z、**rc=0**。最後の 2 行:

```
15 passed, 0 failed, 6 skipped, 5 checked at submission
ok: every check run here passes; the rest are the site's at submission
```

| 結果 | 項目 | 要旨 |
|---|---|---|
| pass | competition_open | 開幕 2026-12-24T19:06:19Z と締切 2026-12-28T11:00:00Z の間 |
| pass | snapshot | 2 files, 483 bytes at `b5e8d207…` |
| pass | license_osi | `SPDX-License-Identifier: MIT` |
| pass | entrypoint | main.ts at the root → node22 |
| skip | strategy_note | 求められていない |
| skip | **repo_readme** | `offers no README template, so no README is asked`（218・221 の判断「README を提出 tree に入れない」を裏付けた） |
| pass | entry_source | 2 files とも source text |
| skip | committed_secret | `--dotenv` なし |
| pass | transcripts_present / transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 127 messages、tool result 61、結果のない tool call 1 |
| pass | thinking_in_window | 167 timestamps がすべて窓内 |
| skip | thinking_committed | check 時点では未署名（submit 時にサイトで pass、§9） |
| pass | **thinking_reproduces** | **7/7 行（100.0%: 7 authored, 0 pasted）**、30% 以上が必要 |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 18 turns（5 以上が必要） |
| pass | thinking_priced | 51 usage records |
| pass | **thinking_revised** | **`the entrypoint main.ts takes its final content from 4 messages that write or edit it, at least 2 required`**（219 の FAIL が解消。221 の Edit 10 回のうち最終内容に残った 4 messages が数えられた） |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致（instruction files collected (55)） |
| pass | thinking_own_work | 7/7 行が agent 自身の記述。他 entry・download 由来は 0 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で submit 時に判定（§9 ですべて pass） |

note: `gitleaks is not installed`（built-in ルールだけで redact。サイト側でも gitleaks が走る）。採点（grade-local）は、コード変更がなく check が全項目 pass したため行っていない（指示書どおり）。

## 9. submit（受け入れ基準 5）— 1 回だけ実行

submit は `--keypair` か signer を明示しないと署名しない（help: `never the keypair file login or register stored`）。そのため keypair.json の**パスだけ**を渡し、ファイルは CLI 自身に読ませた。

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9 \
  --repo-url https://github.com/shin9898/byte-golf-reverse-line \
  --commit b5e8d2074502d0879866e144239bbae4ae6521f7 \
  --bundle ~/claude-queue/artifacts/byte-golf-reverse-line-225/bundle.tar.gz --kit . \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-26T03:11:39Z 開始 → 03:12:40Z 終了、rc=0
- 結果: `accepted (HTTP 202): submission 01a2b055-c17c-7272-a65e-607ddbeaf8b2`
- **submission id: `01a2b055-c17c-7272-a65e-607ddbeaf8b2`**
- サイト受領時刻（receipt `server_time`）: **2026-12-26T03:12:19.831Z**（12:12:19 JST）
- receipt の `repo` = `https://github.com/shin9898/byte-golf-reverse-line`、`commit` = `b5e8d2074502d0879866e144239bbae4ae6521f7`
- サイトが付けた表示名: `Grand Vector 841WH`
- 署名: 支払い先 wallet（`BKDW…5nz8`）で署名、`entry_signature` pass（issued 2026-12-26T03:11:46.385Z）
- CLI の 30 秒待機内の判定: `passed its checks (stage checked)`
- claim code は出力されたが、本人以外に見せないものなのでレポートには書いていない（`status --submission` で再表示できる）

### サイト判定（`status --submission 01a2b055-… --json`、2026-12-26T03:12:47Z、読み取り専用）

- **stage = `checked`**、outcome = null、round 1、problem = null
- next_steps: `Round 1 passed every validity check, and its grading on the dev phase is under way. Poll this status.`

| 結果 | 項目 | 要旨（原文） |
|---|---|---|
| pass | **account_wallet** | `wallet BKDW…5nz8, which signed the entry, is one of the account's entry wallets (2 in all)` |
| pass | **repo_owner** | `shin9898/byte-golf-reverse-line is owned by your GitHub login shin9898` |
| pass | competition_open / quota / form | 締切内・quota 内・form 正常 |
| pass | entry_signature | 支払い先 wallet で署名 |
| pass | repo_public / license_osi | public・MIT |
| pass | repo_created_after_open | 作成 2026-12-25T02:41:52Z（開幕後） |
| pass | commit_in_repo | `b5e8d207…` is on a branch |
| pass | duplicate_snapshot | 他アカウントの既存 entry と重複なし |
| pass | sponsor_self_entry / entry_source / committed_secret / security_audit | 問題なし |
| skip | repo_readme | `offers no README template, so no README is asked` |
| pass | repo_about | website が make.fun、topic makefun（`ai-agents`, `bounties` は推奨のみ） |
| pass | transcripts_present / transcripts_recorded / thinking_wellformed / thinking_in_window | 3 sessions・167 timestamps 窓内 |
| pass | **thinking_committed** | 署名済み entry message が upload の Transcripts sha256 `ad582f24…0658` を名指し |
| pass | **thinking_reproduces** | 7/7（100.0%） |
| pass | thinking_turns / thinking_priced | 18 turns・51 usage records |
| pass | **thinking_revised** | main.ts の最終内容は 4 messages から |
| pass | transcripts_run_record / thinking_own_work | 一致・7/7 自作 |
| skip | thinking_on_task / thinking_fresh | 対象外 |

この版への提出は本チケットの 1 回のみ。2 回目は行わない。

## 10. 指示書との食い違い・気づき

1. kit の tarball（`f4245559…` → `e43c2b31…`）と CLI（`b1cdb08d…` → `76191066…`）は 219 から更新されていた。bundle_sha256（ルール本体）は不変だった
2. 指示書の手順 9 は「署名つき submit」とだけあり、署名方法の指定はない。現行 CLI は保存済み keypair では自動署名しないため、`--keypair <path>` を明示した（値は読んでいない）
3. 環境ゲートの探索範囲に ChatGPT 同梱の Node v24.22.1 も見つかったが、指示書の前例どおり Cursor 同梱を使った

## 11. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI には `HOME` とパスだけを渡し、値は CLI 自身が読んだ。本レポートには API キー・鍵の値、claim code、redact.txt の中身を含めていない。wallet アドレスは先頭・末尾 4 文字だけにした。64 桁の hex は sha256、40 桁の hex はコミット SHA と blob、UUID 形式はセッション id / submission id である。submit・status のログ（claim code を含む）は mode 600 で作業ディレクトリにだけ置き、リポジトリには入れていない。
