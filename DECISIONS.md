# 決定事項 / Branching & GitHub 管理

このドキュメントはプロジェクトの主要な運用決定をまとめます。

## 目的
- リポジトリを GitHub で管理する。
- 安定した `main` を保ち、機能ごとに分かりやすく開発するためのブランチ戦略を採用する。

## ブランチ戦略（採用）
- `main`
  - 常にデプロイ可能で安定した状態を保つ。
- `develop`（オプションだが当面作成する）
  - 日常的な統合ブランチ。複数の feature をマージして統合検証を行う。
- `feature/*`
  - 機能ごとの開発。例: `feature/course-gen`, `feature/route-gen`, `feature/ui-autocomplete`。
- `chore/*`
  - ドキュメント整備や環境設定などの雑務。
- `fix/*`, `hotfix/*`
  - バグ修正・本番緊急修正用。
- `release/*`
  - リリース候補の最終調整用。

## 命名規約（短）
- feature/<kebab-case>
- fix/<short-desc>
- chore/<task>
- release/vX.Y.Z

## プルリク（PR）ルール（推奨）
- PR は基本1つの目的に絞る。
- PR の説明に「目的・変更点・確認手順」を必ず記載する。
- マージは Squash merge を推奨（履歴を簡潔に保つため）。
- レビュー: 最低1人（個人プロジェクトならセルフレビュー可）

## CI / ブランチ保護（推奨）
- `main` は保護する（強制プッシュ禁止、直接コミット禁止）。
- PR マージ前に簡易 lint / ビルドチェックを通す。

## セキュリティ / API キー
- API キーはリポジトリに直接コミットしない。
- ローカル開発用は README の手順に従い環境変数またはファイルで設定する。

## 次の運用タスク
1. リモート GitHub リポジトリを作成する（`git remote add origin <url>`）。
2. `develop`, `feature/course-gen` 等のブランチを作成して push する。
3. GitHub 上で `main` ブランチ保護ルールを設定する。

---

作業履歴はこのリポジトリ内のコミットで残します。必要なら別途 `CONTRIBUTING.md` や PR テンプレートを追加します。
