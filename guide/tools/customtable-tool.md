---
title: 難易度表まとめカスタムフォルダ生成ツール
description: 複数の難易度表を1つのカスタムフォルダにまとめる
order: 1
---

beatoraja に難易度表をたくさん登録すると、選曲画面のルートに表が並んで見づらくなります。
このツールを使うと、複数の表を **1つのカスタムフォルダの中に「表 → レベル」の形でまとめて** 表示できます。
bat をダブルクリックするだけで、最新の状態に更新できます。

```
（既存のカスタムフォルダはそのまま）
obj難易度表
 ├ 表A
 │  ├ ★1
 │  ├ ★2 …
 ├ 表B
 │  ├ sl0
 │  ├ sl1 …
 └ …
```

- [GitHub のページ（説明・ソース）](https://github.com/mi1-bm/customtable_tool)
- [zip でダウンロード](https://github.com/mi1-bm/customtable_tool/archive/refs/heads/main.zip)

## 特徴

- `table_url.txt` に表の URL を1行書いて bat を実行するだけで、表を追加できる
- 表のページURL・`header.json` のURL・ローカルのファイルパスのどれでも読み込める
- 取得に失敗したときは前回の cache を使うので、表サイトが落ちていてもフォルダは消えない
- Python の標準ライブラリだけで動く（追加のインストールは不要）

## 動作環境

- Windows
- beatoraja（0.8.9 で動作確認）
- Python 3.8 以降

## 使い方（概要）

1. zip を展開して、好きな場所に置く（`beatoraja/folder/` の下でも可）
2. `table_url.txt` に、まとめたい表を1行に1つずつ書く
3. `update_tables.bat` を開いて、`SRC` と `DST`（`default.json` のパス）を自分の環境に合わせる
4. `update_tables.bat` をダブルクリックして実行する
5. beatoraja を再起動する

初めて使うときは、`DST` を別の場所にして出力内容を確認するのがおすすめです。
詳しい設定や `table_url.txt` の書き方は [README](https://github.com/mi1-bm/customtable_tool#readme) を見てください。

## 注意点

- **段位・コースは入りません。** 段位を使いたい表は、beatoraja に表として登録したままにしてください。
- **登録済みの表は二重に表示されます。** まとめで問題ないことを確認できたら、設定画面の表一覧から外してください。
- **表の登録を外すと**、スキンの「難易度表のレベル」表示（曲名横の★12 など）が出なくなる場合があります。
- **beatoraja を更新するときは `folder` を上書きしないでください。** `default.json` が消えます。バックアップをおすすめします。
