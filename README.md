# 夜間標本航海録

身体、感情、行動、癖、違和感を二文字の観測語として採集し、短い観測記録と深掘り標本ページへ接続する静的サイトです。

このリポジトリは GitHub Pages で公開する前提の最小構成です。`knowledge-hub` のように本編 HTML を読める構造を持ちつつ、入口を感情と観測に寄せています。

## 構成

- `docs/worldbuilding.md`: 世界観設定書
- `site/index.html`: 公開トップページ
- `site/styles.css`: 古紙と手書き注釈を模したスタイル
- `site/script.js`: JSON から観測語と標本リンクを描画
- `site/data/genres.json`: 観測語ごとの定義
- `site/data/observations.json`: 観測記録の短文データ
- `site/data/specimens.json`: 深掘り標本ページの一覧データ
- `.github/workflows/pages.yml`: GitHub Pages 配備
- `.github/workflows/repo-hygiene.yml`: 秘密情報や危険ファイルの簡易検査

## 公開方針

- このリポジトリは `public` 前提です。個人情報、認証情報、医療上の機微情報は置かないでください。
- 本編 HTML は `site/articles/` 以下へ追加していく想定です。
- JSON の更新だけでも、トップと観測語一覧は増やせます。

## 追加時の原則

1. 入口は `観測語` にする
2. 本編は `標本ページ` として読む構造にする
3. 余白の手書きは本文の要約ではなく、本音や補助線に使う
4. 外部スクリプトは安易に増やさない
5. 秘密情報は絶対にコミットしない
