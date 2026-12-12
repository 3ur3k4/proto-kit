---
name: proto-docs
description: コミットメッセージを書くとき、または docs/ に決定事項・仕様・手順・経緯を記録するときに使う。Conventional Commits と OKF（Open Knowledge Format）に従う。
---

# Docs partition

## Commits

Conventional Commits に従う。

```
<type>(<scope>): <summary>
```

- type: `feat` `fix` `docs` `refactor` `style` `test` `chore` `perf` `build` `ci`
- scope: 区分名（`frontend` `backend` `physical` `docs`）またはモジュール名
- summary は命令形で簡潔に。破壊的変更は `!` と `BREAKING CHANGE:` フッターで示す。

## Records (OKF)

- 記録は `docs/` を OKF bundle として書く。bundle の外（README.md、CLAUDE.md など）は対象にしない。
- 書く・更新するときは `okf-open-knowledge-format` skill を使う。
- 各ファイルの frontmatter には `type` を必ず入れる。`title` `description` `tags` `timestamp` も入れる。
- `index.md` と `log.md` は予約ファイル。個別の記録には使わない。
  - `index.md` — bundle の目次
  - `log.md` — 作業の経緯を時系列で追記する
- bundle 内のリンクは `/` で始まる bundle 相対パスで書く。

### type vocabulary

表記揺れを避けるため、次の語彙を使う。必要が生じたら、ここに追加してから使う。

| type | 用途 |
|---|---|
| `principle` | プロジェクトのコンセプト・原則 |
| `decision` | 技術選定などの決定と、その理由・比較した候補 |
| `spec` | 要件・受け入れ条件・API などの仕様 |
| `reference` | 配線・ピン配置・環境変数・インターフェースなどの参照情報 |
| `howto` | セットアップや運用の手順 |
| `pending` | 保留事項と保留理由 |

### Validation

コミット前に bundle を検証する。

```
<okf skill の場所>/scripts/validate.sh docs/
```
