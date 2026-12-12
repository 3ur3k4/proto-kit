---
name: proto-backend
description: Web サーバ・API・DB を書くまたは変更するときに使う。Node.js + Hono、環境変数による設定、Tailscale によるリモート管理、physical 区分との境界の切り方を定める。
---

# Backend partition

## Stack

- Web サーバは Node.js + Hono。
- リモートからの管理は Tailscale を経由する。管理用のポートを公開ネットワークに開けない。

## Configuration

- 設定値・秘密情報はすべて環境変数から読む。コードに直書きしない。
- `.env.example` を必ず用意し、全変数をコメント付きで列挙する。実際の `.env` はコミットしない（`.gitignore` に含める）。
- 環境変数を追加・変更したら、`.env.example` と `docs/` の該当 reference を同じコミットで更新する。

## Boundary with physical

- ハードウェア制御は backend に混ぜない。physical 区分のプログラム（Python など）を別プロセスとして呼び出す。
- 呼び出しのインターフェース（引数、戻り値、エラー時の振る舞い）は `docs/` に reference として記録する。
- ハードウェアが未接続・未確定の段階では、インターフェースだけを先に決め、呼び出し側を実装してよい。
