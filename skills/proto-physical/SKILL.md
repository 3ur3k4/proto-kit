---
name: proto-physical
description: Raspberry Pi の GPIO 制御、マイコンのファームウェア、デジファブ・CNC・ペンプロッター向けの処理を書くまたは変更するときに使う。Python によるハード制御、配線・電源の文書化、環境変数による設定を定める。
---

# Physical partition

## Stack

- Raspberry Pi 上のハードウェア制御は Python で書く。
- Web サーバなど他の責務とは別プロセスにし、単一の責務だけを持たせる。

## Wiring and power as source of truth

- 配線、ピン配置、電源構成、使用部品は `docs/` に OKF の reference として記録し、これを正本とする。
- コード中のピン番号・定数は、その reference と一致させる。食い違いを見つけたら、どちらが正しいかを確認してから直す。
- 配線や電源を変えたら、コードより先に reference を更新する。

## Configuration

- ピン番号、シリアルポート、ボーレート、機械ごとの寸法などの環境依存値は環境変数または設定ファイルに集める。
- `.env.example`（または設定ファイルの example）を用意し、実機固有の値はコミットしない。

## Working style

- 厳密さよりも、まず実機で動かして確かめることを優先する。
- 未確定の物理設計に依存する部分は、インターフェースだけを決めて保留とし、`docs/` に保留理由を残す。
