import type { APIRoute } from "astro";

// /llms.txt — AI検索向けのサイト要約（GEO G-01）
// 静的ファイル配信だと Content-Type に charset が付かず、ブラウザで文字化けするため
// エンドポイントで text/plain; charset=utf-8 を明示して返す。

const BODY = `# ペナン日本人教会 / Penang Japanese Church

> マレーシア・ペナン島（Tanjung Bungah）にあるプロテスタント教会。日本語で礼拝を行っています。

## 基本情報

- 名称: ペナン日本人教会 / Penang Japanese Church（PJC）
- 所在地: Twin Towers Condominium, Tanjung Bungah, Penang, Malaysia
- 礼拝日時: 毎週日曜日 10:30〜12:00
- 言語: 日本語
- 教派: プロテスタント長老派

## 主要ページ

- /: トップ（礼拝の案内、最新のお知らせ）
- /about: 教会について（信仰告白＝使徒信条、牧師紹介）
- /sermons: 礼拝（日時・場所・言語の案内、説教一覧）
- /events: イベント（クリスマス会など）
- /news: お知らせ
- /contact: お問い合わせ

## 補足

- 初めての方は事前にお問い合わせください。
- どなたでも参加できます。
`;

export const GET: APIRoute = () =>
	new Response(BODY, {
		status: 200,
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
