#!/usr/bin/env node
// proto-kit CLI
// 共通原則と区分 skill を Claude Code に導入し、プロジェクトの雛形を作る。
// 依存なし（Node.js 標準モジュールのみ）。

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_SRC = path.join(KIT, "skills");
const GLOBAL_MD_SRC = path.join(KIT, "global", "CLAUDE.md");
const TEMPLATE_SRC = path.join(KIT, "template");

const HOME_CLAUDE = path.join(os.homedir(), ".claude");
const MARKER_FILE = ".proto-kit"; // proto-kit が管理する skill の目印
const BEGIN = "<!-- proto-kit:begin -->";
const END = "<!-- proto-kit:end -->";

// 雛形内で名前を変えて保存しているファイル（npm が除外・改名するため）
const RENAMES = { _gitignore: ".gitignore", "_env.example": ".env.example" };
const GITIGNORE = ".env\nnode_modules/\n.DS_Store\n";

// ---------- helpers ----------

const log = (msg) => console.log(msg);
const fail = (msg) => {
  console.error(`error: ${msg}`);
  process.exit(1);
};

function version() {
  return JSON.parse(fs.readFileSync(path.join(KIT, "package.json"), "utf8")).version;
}

function skillNames() {
  return fs
    .readdirSync(SKILLS_SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

// skill を dest/skills/<name> にコピーする。proto-kit 管理外の同名フォルダは上書きしない。
function copySkills(skillsDir, { force }) {
  fs.mkdirSync(skillsDir, { recursive: true });
  for (const name of skillNames()) {
    const dest = path.join(skillsDir, name);
    const managed = fs.existsSync(path.join(dest, MARKER_FILE));
    if (fs.existsSync(dest) && !managed && !force) {
      log(`  skip   ${name}（proto-kit 管理外の同名フォルダがあります。--force で上書き）`);
      continue;
    }
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(path.join(SKILLS_SRC, name), dest, { recursive: true });
    fs.writeFileSync(path.join(dest, MARKER_FILE), `proto-kit ${version()}\n`);
    log(`  skill  ${name}`);
  }
}

// target の CLAUDE.md に、importLine を囲んだ管理ブロックを置く（既存の内容は残す）。
function ensureImport(claudeMd, importLine, { backup = false } = {}) {
  const block = `${BEGIN}\n${importLine}\n${END}`;
  const current = fs.existsSync(claudeMd) ? fs.readFileSync(claudeMd, "utf8") : "";
  let next;
  if (current.includes(BEGIN) && current.includes(END)) {
    next = current.replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}`), block);
  } else {
    if (current && backup) fs.copyFileSync(claudeMd, `${claudeMd}.bak`);
    next = `${current.trimEnd()}${current ? "\n\n" : ""}${block}\n`;
  }
  if (next !== current) fs.writeFileSync(claudeMd, next);
  log(`  import ${claudeMd}`);
}

function removeImport(claudeMd) {
  if (!fs.existsSync(claudeMd)) return;
  const current = fs.readFileSync(claudeMd, "utf8");
  const next = current.replace(new RegExp(`\\n*${BEGIN}[\\s\\S]*?${END}\\n?`), "\n");
  if (next !== current) {
    fs.writeFileSync(claudeMd, next.trimEnd() + "\n");
    log(`  remove import ${claudeMd}`);
  }
}

function copyTemplate(dir) {
  const today = new Date().toISOString().slice(0, 10);
  const walk = (src, dest) => {
    fs.mkdirSync(dest, { recursive: true });
    for (const e of fs.readdirSync(src, { withFileTypes: true })) {
      const from = path.join(src, e.name);
      const to = path.join(dest, RENAMES[e.name] ?? e.name);
      if (e.isDirectory()) walk(from, to);
      else fs.writeFileSync(to, fs.readFileSync(from, "utf8").replaceAll("YYYY-MM-DD", today));
    }
  };
  walk(TEMPLATE_SRC, dir);
  const gi = path.join(dir, ".gitignore");
  if (!fs.existsSync(gi)) fs.writeFileSync(gi, GITIGNORE);
}

function gitInit(dir) {
  try {
    execFileSync("git", ["init", "-q"], { cwd: dir });
    execFileSync("git", ["add", "-A"], { cwd: dir });
    execFileSync("git", ["commit", "-qm", "chore: initialize from proto-kit template"], {
      cwd: dir,
      stdio: "pipe",
    });
    log("  git    initial commit");
  } catch {
    log("  git    初回コミットを作れませんでした（git のユーザー設定を確認してください）");
  }
}

// ---------- commands ----------

function install({ force }) {
  log(`proto-kit ${version()} → ${HOME_CLAUDE}`);
  copySkills(path.join(HOME_CLAUDE, "skills"), { force });
  const dest = path.join(HOME_CLAUDE, "proto-kit", "CLAUDE.md");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(GLOBAL_MD_SRC, dest);
  ensureImport(path.join(HOME_CLAUDE, "CLAUDE.md"), "@~/.claude/proto-kit/CLAUDE.md", { backup: true });
  log("done. Claude Code を開き直し、/skills で proto-* を確認してください。");
}

function uninstall() {
  log(`proto-kit uninstall ← ${HOME_CLAUDE}`);
  for (const name of skillNames()) {
    const dest = path.join(HOME_CLAUDE, "skills", name);
    if (fs.existsSync(path.join(dest, MARKER_FILE))) {
      fs.rmSync(dest, { recursive: true, force: true });
      log(`  remove ${name}`);
    }
  }
  fs.rmSync(path.join(HOME_CLAUDE, "proto-kit"), { recursive: true, force: true });
  removeImport(path.join(HOME_CLAUDE, "CLAUDE.md"));
  log("done.");
}

function vendor(dir, { force }) {
  const root = path.resolve(dir);
  if (!fs.existsSync(root)) fail(`${root} がありません`);
  log(`proto-kit ${version()} → ${root}（プロジェクトに同梱）`);
  copySkills(path.join(root, ".claude", "skills"), { force });
  fs.mkdirSync(path.join(root, ".claude"), { recursive: true });
  fs.copyFileSync(GLOBAL_MD_SRC, path.join(root, ".claude", "proto-kit.md"));
  ensureImport(path.join(root, "CLAUDE.md"), "@.claude/proto-kit.md");
  log("done. 同梱した内容はこのリポジトリと一緒にコミットしてください。");
}

function init(dir, opts) {
  if (!dir) fail("作成先を指定してください: proto-kit init <dir>");
  const root = path.resolve(dir);
  if (fs.existsSync(root) && fs.readdirSync(root).length > 0) fail(`${root} は空ではありません`);
  log(`proto-kit ${version()} → ${root}`);
  copyTemplate(root);
  log("  template copied");
  if (opts.vendor) vendor(root, opts);
  gitInit(root);
  log("done. CLAUDE.md と docs/ の <...> を埋めてから実装を始めてください。");
}

function help() {
  log(`proto-kit ${version()}

Usage:
  npx github:3ur3k4/proto-kit <command> [options]

Commands:
  install             共通原則と proto-* skill を ~/.claude に導入・更新する
  uninstall           ~/.claude から proto-kit の導入分を取り除く
  init <dir>          雛形から新しいプロジェクトを作る
  vendor [dir]        原則と skill をプロジェクト内に同梱する（既定: カレント）

Options:
  --vendor            init と同時に vendor する
  --force             proto-kit 管理外の同名 skill も上書きする
  -v, --version       バージョンを表示する
  -h, --help          このヘルプを表示する`);
}

// ---------- main ----------

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("-")));
const [cmd, target] = args.filter((a) => !a.startsWith("-"));
const opts = { force: flags.has("--force"), vendor: flags.has("--vendor") };

if (flags.has("-v") || flags.has("--version")) log(version());
else if (cmd === "install") install(opts);
else if (cmd === "uninstall") uninstall();
else if (cmd === "init") init(target, opts);
else if (cmd === "vendor") vendor(target ?? ".", opts);
else help();
