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

拡張機能はVS Code Marketplaceで、パブリッシャー`sugorokuya`から公開しています。公開には、パブリッシャーのメンバー(OwnerまたはContributor)のMicrosoftアカウントが必要です。

公開の前に`package.json`の`version`を上げ、`README.md`のRelease Notesに変更点を追記しておきます。

### 方法1: GitHub Releaseを作って公開する(おすすめ)

GitHub Actionsのワークフロー(`.github/workflows/publish.yml`)が、MarketplaceのTrusted Publishingで公開します。PATは不要です。

1. `package.json`の`version`と`README.md`のRelease Notesを更新したPRを、mainにマージします。
2. GitHubのリポジトリの「Releases」で「Draft a new release」を開きます。
3. タグに「`v`+バージョン」(例: `v0.2.2`)を新しく作り、対象はmainにします。タイトルと説明を書いて「Publish release」を押します。
   - 「Set as a pre-release」にチェックを入れたリリースは公開されません。
4. 「Actions」タブで「Publish to VS Code Marketplace」が「Waiting」になるので、「Review deployments」から承認します(environment「marketplace」の承認者だけが承認できます)。
5. ワークフローが成功すると、Marketplaceに公開され、作られたVSIXがリリースに添付されます。

ワークフローは、タグと`package.json`のバージョンが一致しないと止まります。

この方法を使うには、Marketplaceの管理ページの「Trusted Publishing」タブに、次のポリシーが登録されている必要があります。

| 項目 | 値 |
|---|---|
| Repository owner | `sugorokuya` |
| Repository | `riteplain-vscode-ext` |
| Workflow | `publish.yml` |
| Environment | `marketplace` |

### 方法2: 管理ページからVSIXをアップロードする(PAT不要)

1. 上の「パッケージング」の手順で`.vsix`ファイルを作ります。
2. [Marketplaceの管理ページ](https://marketplace.visualstudio.com/manage)に、パブリッシャーのメンバーのアカウントでサインインします。
3. 左側でパブリッシャー`sugorokuya`を選び、RitePlainの行の「⋮」から「Update」を選びます。
4. 作った`.vsix`ファイルをアップロードします。
5. しばらく「Verifying」(検証中)と表示されます。数分後にVersion欄が新しいバージョンになれば公開完了です。

### 方法3: コマンドで公開する(PATが必要)

1. Azure DevOpsでPersonal Access Token(PAT)を取得します。
2. 次のコマンドでPATを登録し、拡張機能を公開します。

```bash
# 初回のみ。PATの入力を求められ、vsceがPATを保存する
vsce login sugorokuya

# 公開
vsce publish
```

`vsce publish -p <PAT>`のようにコマンドラインでPATを渡すと、シェルの履歴にPATが残るので避けてください。

PATの取得方法や、PATを使わない公開方法(GitHub ActionsのTrusted Publishingなど)は変わることがあります。公開の前に[VS Codeの公式ドキュメント](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)を確認してください。

### パブリッシャーにメンバーを追加する

管理ページの「Members」タブで「+ Add」からメンバーを追加できます。ただし、メールアドレスを入力すると「Invalid domain.」と表示され、追加できないことがあります。その場合は、メールアドレスの代わりにアカウントのIDを入力します。

1. 追加される人が、自分のアカウントでサインインしたブラウザで、次のアドレスを開きます。
   ```
   https://app.vssps.visualstudio.com/_apis/profile/profiles/me?api-version=7.1
   ```
2. 表示されたJSONの`"id"`の値(`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`の形)をコピーします。
3. パブリッシャーのOwnerが「Members」タブの「+ Add」で、その値を入力し、役割を選んで追加します。

同じメールアドレスで「個人用アカウント」と「職場または学校アカウント」の両方を持っている場合、メンバーとして登録されるのはIDを調べたほうのアカウントだけです。サインイン時にアカウントの種類を訊かれたら、IDを調べたときと同じほうを選んでください。

## アイコンの更新

`icon.png`ファイルを拡張機能に含めることで、カスタムアイコンを設定できます。アイコンは128x128ピクセル以上のPNG形式が推奨されています。