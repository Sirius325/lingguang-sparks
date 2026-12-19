# Contributing / 参与贡献

Thanks for stopping by. Lingguang is a small personal project, maintained
on a best-effort basis — issues and pull requests are welcome.

谢谢你来。灵光是个人小项目，尽力维护，欢迎提 issue 和 PR。

## Ground rules / 基本约定

- Keep it dependency-free: vanilla HTML/CSS/JS, no build step, no CDNs.
- Keep it local-first: no accounts, no server, no tracking. User data and
  API keys stay in the browser.
- Keep both languages complete: every UI string needs a 中文 and an English
  entry in the `I18N` table in `app.js`.
- Keep the two-tab layout (Ideas / Sparks) and the calm, uncluttered UI.
- After changing code, bump `CACHE_VERSION` in `sw.js`.

- 保持零依赖：原生 HTML/CSS/JS，无构建步骤，无 CDN。
- 保持本地优先：无账号、无服务器、无追踪；用户数据和 API Key 只存浏览器。
- 中英文文案要齐全：`app.js` 的 `I18N` 表里每条都要有中文和英文。
- 保持双 Tab（灵光 / 火花）和简洁界面。
- 改完代码记得把 `sw.js` 的 `CACHE_VERSION` 加一。

## Trying changes / 本地试改

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.
