# CGM みんなのストーリー

CGM配下に設置する「みんなのストーリー」用の静的サイトです。

## 公開方法

この `site` フォルダの中身をGitHubリポジトリのルートとしてpushすれば、GitHub Pagesなどの静的ホスティングで公開できます。

## パスワード制限について

`assets/auth.js` に簡易パスワード画面を入れています。  
現在の初期パスワードは別途共有されたものを使用してください。

重要: GitHub Pagesのような静的サイトでは、サーバー側の本格的な認証はできません。この仕組みは、URLを知っている人への簡易的な閲覧制限です。厳密に一部の人だけへ限定したい場合は、Privateリポジトリで共有するか、Cloudflare Access / Netlify / Vercelなどの認証機能付きホスティングを使ってください。

## パスワード変更

新しいパスワードのSHA-256ハッシュを作り、`assets/auth.js` の `PASSWORD_HASH` を置き換えてください。

```sh
node -e "crypto=require('crypto'); console.log(crypto.createHash('sha256').update('ここに新しいパスワード').digest('hex'))"
```

## ファイル構成

- `index.html`: 記事一覧
- `articles/`: 個別記事ページ
- `assets/images/`: 記事画像
- `assets/styles.css`: デザイン
- `assets/auth.js`: 簡易パスワード画面
