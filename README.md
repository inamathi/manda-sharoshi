# M&A社会保険労務士事務所 Webサイト

Astro 7 + EmDash（登録画面つきCMS）+ Cloudflare（D1 = データベース / R2 = 画像・PDF）

## 手元で動かす（Cloudflareの契約は不要）

```bash
node -v        # 22.16 以上
npm install
npm run dev
```

- サイト： http://localhost:4321/
- 登録画面： http://localhost:4321/_emdash/admin （初回は設定画面。最初に登録した人が管理者になる）

手元のデータは `.wrangler/` に入る。最初からやり直すときは、開発サーバーを止めてこのフォルダを削除する。

## ファイルの場所

| 変えたいもの | ファイル |
|---|---|
| メニュー、業務案内の項目 | `src/data/navItems.ts` |
| 色、ブレークポイント | `src/styles/_var.scss` |
| 共通のヘッダー、フッター | `src/components/` |
| 各ページ | `src/pages/` |
| 登録画面の入力項目（初回のみ反映） | `seed/seed.json` |
| お問い合わせのメール送信（未実装） | `src/lib/mail.ts` |

`seed.json` は空のデータベースに一度だけ反映される。運用開始後の項目変更は、登録画面の「コンテンツタイプ」で行う。

## 公開前に必ず行うこと

- [ ] `c-draft` で検索し、原稿待ちを0件にする
- [ ] `src/lib/mail.ts` にメール送信を実装し、受信を確認する
- [ ] プライバシーポリシーの文面を事務所に確認してもらう
- [ ] D1を作成し、`wrangler.jsonc` の `database_id` を差し替える
- [ ] R2を作成する
- [ ] 公開後すぐに管理者を登録する（最初に登録した人が管理者になるため）
- [ ] 旧サイトのURLから新しいURLへの転送を設定する

## バージョンについて

`@astrojs/cloudflare` は14系を使う。15系は設定ファイルの形式が異なるため、`wrangler.jsonc` のままでは動かない。
