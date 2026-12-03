# ペナン日本人教会 / Penang Japanese Church

マレーシア・ペナン島にあるプロテスタント教会「ペナン日本人教会」の公式ウェブサイトです。
This repository contains the official website of Penang Japanese Church (PJC), a Japanese Protestant church in Penang, Malaysia.

## サイト / Live site

**https://penang.japanesechurch.workers.dev**

- 礼拝のご案内、お知らせ、イベント、メッセージ（説教）、教会について（信仰告白・スタッフ紹介）
- 会堂：マレーシア・ペナン州タンジュン・ブンガ
- 日本語での礼拝を守っています（見学・参加はどなたでも）

## 技術構成 / Tech stack

| | |
|---|---|
| フレームワーク | [Astro 7](https://astro.build/) ＋ [`@astrojs/cloudflare`](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) |
| CMS | [EmDash](https://github.com/emdash-cms/emdash) 0.30（ページ・お知らせ・スタッフ等をブラウザから編集） |
| ホスティング | Cloudflare Workers（SSR） |
| データベース | Cloudflare D1 |
| 画像・メディア | Cloudflare R2 |
| 言語 | TypeScript / Astro |

コンテンツはすべて CMS（`/_emdash/admin`）で管理しており、コードを触らずに文章・写真を更新できます。

## ローカル開発 / Development

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 本番ビルド
pnpm deploy     # ビルド＋Cloudflare Workers へデプロイ
```

- Node.js 20 以上、pnpm 11 系を想定しています。
- 環境変数は `.env` に置きます（`EMDASH_ENCRYPTION_KEY` など）。**`.env` はコミットしないでください。**

## ライセンス / License

MIT — [EmDash](https://github.com/emdash-cms/emdash) と同じライセンスです。

---

お問い合わせはサイトの「お問い合わせ」ページ、または教会の Facebook グループまでお願いします。
