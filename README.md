# proto-kit

Claude Code でラピッドプロトタイピングするための、共通原則・区分 skill・プロジェクト雛形のセット。

- **共通原則**（`global/CLAUDE.md`）— どのリポジトリでも効く判断の軸と、区分への振り分け
- **区分 skill**（`skills/`）— 作業内容に応じて読み込まれる詳細ルール
- **雛形**（`template/`）— OKF 形式の `docs/` を含むプロジェクトの初期構成

## Quick start

```sh
# 1. 共通原則と skill を ~/.claude に導入（PC ごとに 1 回。更新時も同じコマンド）
npx github:3ur3k4/proto-kit install

# 2. 新しいプロジェクトを作る
npx github:3ur3k4/proto-kit init my-app
```

Node.js 18 以上と git が必要です。

## Commands

| コマンド | 内容 |
|---|---|
| `install` | 共通原則と `proto-*` skill を `~/.claude` に導入・更新する |
| `uninstall` | `~/.claude` から proto-kit の導入分だけを取り除く |
| `init <dir>` | 雛形から新しいプロジェクトを作り、初回コミットまで行う |
| `init <dir> --vendor` | 上に加えて、原則と skill をプロジェクト内に同梱する |
| `vendor [dir]` | 既存プロジェクトに原則と skill を同梱する |

`--force` を付けると、proto-kit 管理外の同名 skill も上書きします。

## Global と vendor

| | global（`install`） | vendor（`vendor` / `--vendor`） |
|---|---|---|
| 置き場所 | `~/.claude/` | `<project>/.claude/` |
| 更新 | `install` を再実行すると全プロジェクトに反映 | `vendor` を再実行したプロジェクトだけに反映 |
| 向いている場面 | 自分一人で手早く試作する | 人に渡す、長期保存する、複数人で開発する |

両方ある場合は、Claude Code がプロジェクト側の内容も読み込みます。食い違いがあればプロジェクト側を優先してください。

## Skills

| skill | 使う場面 |
|---|---|
| `proto-frontend` | UI、スタイル、UI 文言 |
| `proto-backend` | Web サーバ、API、DB |
| `proto-physical` | Raspberry Pi 制御、マイコン、デジファブ・CNC |
| `proto-docs` | コミット（Conventional Commits）、`docs/` の記録（OKF） |

skill だけが必要なら、[skills CLI](https://github.com/vercel-labs/skills) でも導入できます。

```sh
npx skills add 3ur3k4/proto-kit
```

この方法では共通原則（`CLAUDE.md`）と雛形は入りません。

## External skills

proto-kit の skill は次の外部 skill を呼び出す前提で書かれています。別途導入してください。

| skill | 区分 |
|---|---|
| frontend-design | frontend |
| Impeccable | frontend |
| ja-formal-wording | frontend |
| okf-open-knowledge-format | docs |

## Customize

このリポジトリを fork し、`skills/` と `global/CLAUDE.md` を編集します。区分を増やすときは `skills/proto-<name>/SKILL.md` を追加し、`global/CLAUDE.md` の区分表に 1 行足します。

## License

MIT
