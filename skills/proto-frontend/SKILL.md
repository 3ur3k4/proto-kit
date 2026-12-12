---
name: proto-frontend
description: UI・画面・スタイル・UI 文言を書くまたは変更するときに使う。Vue 3 + Vite + Pinia、CSS Modules と tokens.css によるスタイリング、外部デザイン skill の使い分けを定める。
---

# Frontend partition

## Stack

- Vue 3（Composition API、`<script setup>`）+ Vite + Pinia。
- スタイルは Vanilla CSS + CSS Modules。Tailwind は使わない。
- 共通スタイルは次の 2 ファイルに分ける。
  - `src/styles/tokens.css` — 色・余白・タイポグラフィのカスタムプロパティ
  - `src/styles/base.css` — リセットと要素の基本スタイル
- コンポーネントの CSS は tokens のカスタムプロパティだけを参照し、値を直書きしない。

## Color

- 色は必ず `tokens.css` のトークンとして定義する。
- トークンは役割で命名する（例: `--color-ground`、`--color-text`、`--color-accent-*`）。見た目の名前（`--red` など）にしない。
- 新しい色が必要になったら、コンポーネントに書く前に tokens へ追加し、`docs/` に理由を残す。

## UI copy

- UI 文言は自然な書き言葉の日本語にする。英語ラベルの直訳や口語を避ける。
- 文言を書く・直すときは `ja-formal-wording` skill を使う。

## External skills

| 状況 | skill |
|---|---|
| 新しい画面を作る、見た目の方向性を決める | `frontend-design` |
| UI ファイルを編集する（hooks で自動実行） | Impeccable |
| UI 文言・通知・エラーメッセージ | `ja-formal-wording` |

外部 skill が Tailwind やユーティリティクラスを前提にした提案をした場合は、意図だけを取り出し、CSS Modules と tokens.css に置き換えて実装する。
