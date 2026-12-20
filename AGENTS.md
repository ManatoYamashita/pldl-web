# AGENTS.md

## 参照優先順位
1. 本ファイル（運用ルール）
2. `.claude/CLAUDE.md`（docs運用・命名規約）
3. `docs/INDEX.md`（最新の知見と配置）

## ドキュメント運用
- `docs/` は唯一のSoT。直下に置けるのは `docs/INDEX.md` のみ。その他はサブディレクトリへ。
- サブディレクトリは必要最小限にし、`kebab-case` 命名を徹底。追加・更新時は必ず `docs/INDEX.md` を改訂。
- 機密情報は保存禁止。ドキュメント関連コミットは `DOC:` プレフィックスを推奨。

## 作業フロー（PDCA）
- **PLAN**: ルール確認とToDo化から開始することを厳守。
- **DO**: 小さな単位で実装し、対応ドキュメントを即時更新。
- **CHECK**: リンク切れ、命名不整合、重複を確認。
- **ACTION**: 改善点と知見を `docs/` に蓄積し、必要ならルール更新提案を行う。

## コミュニケーション
- 回答は日本語、絵文字は最小限。意図・影響・テスト結果を簡潔に共有。
- 外部ライブラリ追加時は目的・代替・影響範囲を説明し、承認を得ること。

## コミット方針
- ドキュメント更新: `DOC: ...`
- コード変更: 目的がわかる短いメッセージ。不要な改行・空白調整のみのコミットは避ける。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
