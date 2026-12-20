# GitHub Pagesへのデプロイ手順

## ステップ1: GitHubにリポジトリを作成

1. https://github.com にアクセスしてログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名: `okinawa-trip`
4. 「Public」を選択
5. 「Create repository」をクリック

## ステップ2: ローカルからプッシュ

PowerShellまたはコマンドプロンプトで以下を実行：

```powershell
# プロジェクトディレクトリに移動
cd "c:\Users\kosuk\OneDrive\ドキュメント\Kiro\okinawa-trip"

# Gitリポジトリを初期化
git init

# すべてのファイルをステージング
git add .

# コミット
git commit -m "Initial commit: 沖縄家族旅行プラン"

# メインブランチに変更
git branch -M main

# リモートリポジトリを追加（[ユーザー名]を自分のものに変更）
git remote add origin https://github.com/[ユーザー名]/okinawa-trip.git

# プッシュ
git push -u origin main
```

## ステップ3: GitHub Pagesを有効化

1. GitHubのリポジトリページに移動
2. 「Settings」タブをクリック
3. 左サイドバーの「Pages」をクリック
4. 「Build and deployment」セクションで：
   - Source: 「Deploy from a branch」
   - Branch: 「main」を選択、フォルダは「/ (root)」
5. 「Save」をクリック

## ステップ4: サイトの確認

3～5分後、以下のURLでアクセス可能になります：

```
https://[ユーザー名].github.io/okinawa-trip/
```

## トラブルシューティング

### 404エラーが出る場合
- 5分程度待ってから再度アクセス
- GitHub PagesのSettingsで正しくブランチが設定されているか確認

### プッシュできない場合
```powershell
# 認証情報を再設定
git config --global user.name "あなたの名前"
git config --global user.email "あなたのメールアドレス"
```

### 変更を反映したい場合
```powershell
git add .
git commit -m "更新内容の説明"
git push
```

## 完了！

サイトが公開されたら、URLを家族と共有して旅行の準備に使えます！
