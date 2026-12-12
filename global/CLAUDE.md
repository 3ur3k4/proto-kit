# Global principles

全リポジトリ共通。詳細は区分ごとの skill に置き、ここには判断の軸だけを書く。

## Core

- 実装の前に、そのプロジェクトの原則（コンセプト・制約）を言語化して `docs/` に置く。原則が曖昧なまま実装を始めない。
- 型定義などの実装で自然に解決できるなら、原則のほうを実装に合わせて更新してよい。その場合は理由を記録する。
- リポジトリを正本とする。決定事項・経緯・未決事項はファイルに残し、会話にだけ残さない。
- 文書は人間と AI agent の両方が読む前提で書く。曖昧な表現を避け、受け入れ条件はテスト可能な形にする。
- SOLID と関心の分離を守る。異なる責務は別モジュール、必要なら別プロセスに分ける。
- コード・コメント・文書の語彙は、プロジェクトのコンセプトと揃える。

## Partitions

作業内容に応じて、対応する skill を読み込んでから着手する。

| 区分 | 対象 | skill |
|---|---|---|
| frontend | UI、スタイル、UI 文言 | `proto-frontend` |
| backend | Web サーバ、API、DB | `proto-backend` |
| physical | Raspberry Pi 制御、マイコン、デジファブ・CNC | `proto-physical` |
| docs | コミット、`docs/` の記録 | `proto-docs` |

複数の区分にまたがる場合は、該当する skill をすべて読む。区分の境界（例: backend と physical）はプロセスまたは明示的なインターフェースで分ける。

## Skill precedence

外部 skill（frontend-design、Impeccable など）の推奨とこのファイル・`proto-*` skill の原則が衝突した場合は、こちらの原則を優先する。

## Project override

プロジェクト直下の `CLAUDE.md` に書かれた内容は、このファイルより優先する。
