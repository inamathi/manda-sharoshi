import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import emdash from "emdash/astro";
import { d1, r2 } from "@emdash-cms/cloudflare";

export default defineConfig({
  site: "https://m-and-a-sharoshi.jp",
  output: "server", // 登録画面とTOPICSに必要。固定ページは各ファイルの prerender = true で静的化
  adapter: cloudflare(),
  i18n: { defaultLocale: "ja", locales: ["ja"] },
  integrations: [
    react(), // 登録画面の表示に必要
    emdash({
      database: d1({ binding: "DB", session: "auto" }), // 記事の保存先
      storage: r2({ binding: "MEDIA" }), // 画像・PDFの保存先
    }),
  ],
});
