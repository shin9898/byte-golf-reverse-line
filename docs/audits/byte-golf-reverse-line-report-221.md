# byte-golf reverse-line 221 rebuild report

- status: DONE (build only). **bundle / kit check / submit は後続の提出チケットの担当**（本チケットでは未実施）
- 提出対象コミット: `b5e8d2074502d0879866e144239bbae4ae6521f7`（このレポートは後のコミットで追加。提出対象の tree には含まれない）
- tree: `LICENSE`（29 B, 土台 3bd866d と同一 blob）、`main.ts`（454 B）の2ファイルのみ
- 途中コミット `c33496a` は size model で悪化したため提出対象ではない

## 前提確認（2026-12-26）
- 土台 3bd866d は origin/maint/byte-golf-reverse-line-build-218 に存在
- credentials: `~/claude-queue/.makefun/credentials` 存在のみ確認（未読）
- requirements: HTTP 200, status open, entry_fee null, entries_close 2026-12-28T11:00:00Z, harness program/v1
- node v22.18.0, gh: shin9898

## main.ts の書き方（R11）
- 旧 main.ts は表示せず、比較用に `git show 3bd866d:main.ts > $TMPDIR/old.ts` で一時ファイルへ出しただけ
- 仕様（218 レポートの I/O 節）から Write で新規作成し、以後 Edit のみ。cat/読み返しはしていない
- Edit 10回（各回の後に自作ケース実行）:
  1. 行ごとの文字列連結ループを map/join に置換
  2. 末尾空要素の判定を `at(-1)` に置換
  3. 入出力ディレクトリの変数名整理（出力側は変数をやめ直接参照）
  4. import を名前付き `node:fs` に、文末セミコロン付与（primer の書き方に寄せる）
  5. アロー関数の引数を括弧付きに
  6. 入力ディレクトリ既定値を `||` から `??` に（旧版と同じ意味に戻す）
  7. `node:path` の `join` を import
  8. 入力パスを `join` で組み立て
  9. 出力パスを `join` で組み立て
  10. 9 で Edit が末尾空白を落とし消えた `, ` 後のスペースを戻す

## サイズ（kit の sim/size-model.ts compressedSizeMilli。旧版で 101.468 を再現して確認）
| 版 | size model | main.ts | git archive\|gzip -9 |
|---|---|---|---|
| 旧 3bd866d | 101.468 | 422 B | 506 B |
| c33496a（途中） | 119.829 | 377 B | 489 B |
| 新 b5e8d20 | **101.011** | 454 B | 516 B |

採点は size model なので新版が小さい（gzip は +10 B だが採点に使われない）。途中で `||`→`??` だけの版が旧版とバイト一致（同じ blob）と判明したため、旧版と異なる実改訂として `join` 版を採用。不要 import を足すとさらに下がる（100.82）が、意味のないコードなのでやめた。

## 動作確認（node 22.18, MAKEFUN_INPUT_DIR/OUTPUT_DIR）
- kit examples ex1 ex2 p01 p02 p03: PASS（バイト比較）
- 自作16ケース: Python のコードポイント逆順オラクルと旧版出力の両方に一致、全 PASS — 空(0B→0B)、`\n`、1行±末尾LF、複数行±末尾LF、空行入り、`a\n\n`、LF×1500、CRLF、CR、BOM、日本語、絵文字/ZWJ/国旗/結合文字/U+1D400、NBSP/U+3000、ランダム3000行
- 大入力: 7.0 MB 1行 0.32 s、7.1 MB 10万行 0.26 s
