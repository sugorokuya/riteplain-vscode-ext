# RitePlain VS Code Extension Packaging Guide

このファイルでは、RitePlain VS Code拡張機能を開発、デバッグ、およびパッケージ化する方法について説明します。

## 開発環境のセットアップ

必要な依存関係をインストールします。

```bash
cd riteplain
npm install
```

## 拡張機能のビルド

拡張機能をビルドするには、以下のコマンドを実行します。

```bash
npm run compile
```

変更を監視して自動的に再コンパイルするには、以下のコマンドを使用します。

```bash
npm run watch
```

## デバッグ

VS Codeでフォルダを開いて、F5キーを押すと、拡張機能が読み込まれた新しいVS Codeウィンドウが起動します。このウィンドウで拡張機能をテストできます。

## パッケージング

リリース用にVSIXパッケージを作成するには、Visual Studio Code Extension Managerをインストールして使用します。

```bash
# VS Code Extensionsパッケージャーをインストール
npm install -g @vscode/vsce

# パッケージを作成
vsce package
```

このコマンドは、拡張機能のルートディレクトリ(`riteplain/`)に`.vsix`ファイルを生成します。ビルド(`npm run package`)は自動で行なわれます。

パッケージに含めるファイルは`.vscodeignore`で絞り込んでいます。含まれるファイルは`vsce ls`で確認できます。

## インストール

生成された`.vsix`ファイルをVS Codeにインストールするには、以下の方法があります。

1. VS Codeの拡張機能ビューを開く
2. ビューの右上にある「...」メニューをクリック
3. 「VSIXからインストール...」を選択
4. 生成した`.vsix`ファイルを選択

## リリース

拡張機能をVS Code Marketplaceに公開するには：

1. [VS Code Marketplace](https://marketplace.visualstudio.com/vscode)にパブリッシャーとして登録します(パブリッシャーIDは`sugorokuya`)。
2. Personal Access Token(PAT)を取得します。
3. 次のコマンドでPATを登録し、拡張機能を公開します。

```bash
# 初回のみ。PATの入力を求められ、vsceがPATを保存する
vsce login sugorokuya

# 公開
vsce publish
```

`vsce publish -p <PAT>`のようにコマンドラインでPATを渡すと、シェルの履歴にPATが残るので避けてください。

PATの取得方法や、PATを使わない公開方法(GitHub ActionsのTrusted Publishingなど)は変わることがあります。公開の前に[VS Codeの公式ドキュメント](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)を確認してください。

## アイコンの更新

`icon.png`ファイルを拡張機能に含めることで、カスタムアイコンを設定できます。アイコンは128x128ピクセル以上のPNG形式が推奨されています。