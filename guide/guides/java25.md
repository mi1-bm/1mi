---
title: beatoraja を Java 25 で動かす
description: Liberica JDK 25 Full と起動用 bat の設定例
order: 2
updated: 2026-12-21
---

beatoraja 0.8.9 を、同梱の JRE ではなく **Java 25（LTS）** で動かすための設定例です。
自分の環境で動いている設定をまとめたものなので、うまく動かないときは元の bat に戻してください。

## 必要なもの

- beatoraja 0.8.9（ここでは `C:\beatoraja` に置いている前提で書きます）
- **Liberica JDK 25 の「Full」版**（Windows x64 の zip）
  - [BellSoft のダウンロードページ](https://bell-sw.com/pages/downloads/) で、バージョン 25 の「Full JDK」を選びます
  - **JavaFX が入っている「Full」を選んでください。** 普通の JDK には JavaFX が入っていないので、起動できないか、IR にログインできません（下の「IR にログインできないとき」を参照）

## 手順

### 1. JDK を置く

zip を展開して、フォルダ名を `jdk` に変えて、beatoraja のフォルダに入れます。
`C:\beatoraja\jdk\bin\java.exe` があれば OK です。

同梱の `jre` フォルダは使わなくなります。すぐには消さずに、名前を変えて（例：`jre_old`）残しておくと、元に戻したいときに楽です。

### 2. beatoraja-config.bat を書き換える

元の `beatoraja-config.bat` をコピーしてバックアップしてから、中身を次のように書き換えます。

```bat
@echo off
cd /d "%~dp0"
start "" /abovenormal /wait /b jdk\bin\java.exe ^
 -Xmx4g ^
 -XX:+UseZGC ^
 -XX:-UsePerfData ^
 -XX:+UseCompactObjectHeaders ^
 --enable-native-access=ALL-UNNAMED,javafx.graphics ^
 --sun-misc-unsafe-memory-access=allow ^
 -Djava.library.path=natives ^
 -cp "beatoraja.jar;ir/*" bms.player.beatoraja.MainLoader %*
```

> **bat は「英数字だけ」「改行は CRLF」で保存してください。**
> コメントなどに日本語を入れて UTF-8 で保存すると、cmd が Shift_JIS として読むので行が壊れて起動しなくなります。
> メモ帳なら「名前を付けて保存」で文字コードを「ANSI」にすれば安全です。

### 3. 起動して確認する

`beatoraja-config.bat` をダブルクリックして起動します。
選曲画面まで行けて、IR を使っている場合はログインできれば完了です。

## 各オプションの意味

| オプション | 意味 |
|---|---|
| `start "" /abovenormal /wait /b` | 優先度を「通常以上」にして起動する。`/b` で新しい窓を開かない |
| `-Xmx4g` | Java が使うメモリ（ヒープ）の上限。ゲーム内の楽曲更新で足りなくならないように 4GB にしている |
| `-XX:+UseZGC` | 停止時間がとても短い GC（ガベージコレクタ）を使う。プレイ中のカクつき対策。公式の bat にも入っている |
| `-XX:-UsePerfData` | 性能計測用の共有ファイルを作らない |
| `-XX:+UseCompactObjectHeaders` | オブジェクトのヘッダーを小さくしてメモリを節約する（Java 25 から正式機能） |
| `--enable-native-access=…` | ネイティブライブラリを使うときの警告を出さない |
| `--sun-misc-unsafe-memory-access=allow` | 古いライブラリが使う機能の警告を出さない |
| `-Djava.library.path=natives` | 音声などのネイティブライブラリ（`natives` フォルダ）を読み込む |
| `-cp "beatoraja.jar;ir/*" …MainLoader` | `ir` フォルダの IR プラグインも読み込んで起動する。`-jar beatoraja.jar` で起動すると IR が読み込まれない |

### メモリの設定について

- `-Xms`（最初に確保するメモリ）は付けていません。
- プレイ中に使うメモリの大半は、テクスチャ・BGA・音声などのヒープの外の領域です。そのため、ヒープを大きくしてもプレイ中の動作はほとんど変わりません。
- ただし、ゲーム内で大量の BMS を読み込む（楽曲更新）ときはヒープを使うので、上限は 4GB にしています。

### 必要に応じて足すもの

- `-XX:+UseLargePages`：大きいページでメモリを確保する。Windows の「メモリ内のページのロック」の権限が必要です（ローカル セキュリティ ポリシーで設定）。権限がないと効果はありません。
- `-Xlog:gc:file=gc.log`：GC の記録を `gc.log` に書き出す。カクつきの原因を調べたいときに使います。

## songdata-updater を使っている場合

songdata-updater は、beatoraja の楽曲データベースの更新（楽曲読み込み）を速くする外部ツールです。
入手方法や使い方は、作者の方の記事を見てください。

- [beatorajaのDB更新を高速化できるかも知れないツール作った（note / ﾏﾝﾊｯﾀﾝｶﾌｪ）](https://note.com/3935/n/nb55e8ee5c858)

使っている場合は、`songdata-updater-run.bat` の java も同じ JDK に変えます。

```bat
@echo off
cd /d "%~dp0"
set JAVA_CMD=.\jdk\bin\java.exe
set OPTION=
%JAVA_CMD% -Xmx4g --enable-native-access=ALL-UNNAMED -jar songdata-updater.jar %OPTION%
pause
```

- まとめて処理するだけなので、GC は指定していません（Java 標準の G1 を使います）。
- `natives` に Everything の DLL（`Everything64.dll`・`Everything3_x64.dll`）を置くと、Everything を使って高速に走査します。置かない場合は普通にフォルダを走査します（曲数が多いと数分かかります）。

## IR にログインできないとき

`IR worker method error : javafx/application/Application` と出てログインできない場合は、使っている Java に JavaFX が入っていません。

- beatoraja 0.8.9 から、IR の処理は別のプロセスで動くようになりました。
- そのため、JavaFX を別にインストールして起動オプションで `--module-path` と `--add-modules` を指定しても、IR 側には届きません。
- **いちばん簡単なのは、JavaFX 入りの JDK（Liberica の Full 版）を使うことです。**
- JavaFX を別に入れて使う場合は、`--module-path` と `--add-modules` を環境変数 `JDK_JAVA_OPTIONS` で渡します。

詳しくは [beatoraja の issue #891](https://github.com/exch-bms2/beatoraja/issues/891) と、公式の起動 bat を整理した [PR #893](https://github.com/exch-bms2/beatoraja/pull/893) を見てください。

## Java 26・27 について

- 長く同じ設定で使うなら、LTS（長期サポート版）の **Java 25 がおすすめ**です。
- Java 26 はサポートが終わっているので、新しい版を試すなら Java 27 です。
- Java 26 からは、AOT キャッシュ（起動を速くする仕組み）を ZGC と一緒に使えます。ただし、**0.8.9 より後の開発版の beatoraja では、AOT キャッシュはおすすめしません**（理由は下）。

### 開発版の beatoraja で AOT キャッシュを使わない理由

開発版は、ランチャー（設定画面）とゲーム本体を別々の Java プロセスで起動します。

- `-XX:` で始まるオプションはゲーム側にも引き継がれるので、2つのプロセスが同じキャッシュファイルを使うことになります。
- 一方、`--enable-native-access` と `--sun-misc-unsafe-memory-access` は引き継がれません。
- そのため、キャッシュを作ったときと読み込むときでオプションが食い違い、`[error][aot]` と出てキャッシュが無効になることがあります。

AOT キャッシュを使っていた場合は、bat から `-XX:AOTCache=…` を消してください。作った `.aot` ファイルも不要です。

### 開発版で警告が出るとき

ゲーム側で `WARNING: … native access …` のような警告が出る場合は、引き継がれない2つのオプションを java の行から消して、`start` の行より前で環境変数として渡します。環境変数なら両方のプロセスに効きます。

```bat
set "JDK_JAVA_OPTIONS=--enable-native-access=ALL-UNNAMED,javafx.graphics --sun-misc-unsafe-memory-access=allow"
```

起動時に `NOTE: Picked up JDK_JAVA_OPTIONS` と出ますが、環境変数を読み込んだというお知らせなので問題ありません。
