# 灵光 Lingguang

**AI-powered — where ideas meet, collide, and spark new ones. AI 驱动 · 让想法相遇，碰撞出火花。**

[English](#english) · [中文说明](#中文)

▶ **在线演示 / Live demo: https://sirius325.github.io/lingguang-sparks/**

![灵光 Lingguang 界面预览 / interface preview](docs/screenshot.png)

![记想法 → 自动关联 → 碰撞出火花 / capture → relate → collide](docs/demo.gif)

> 无账号、无服务器：打开链接就能用，数据只存在你自己的浏览器里。
> No account, no server: open the link and use it — your data stays in your own browser.
>
> 🔑 **灵光是纯 AI 工具，需要你自己的 API Key**（推荐 DeepSeek，已验证可直连；也支持 Kimi / 通义千问 / OpenAI / OpenRouter，设置里只填 Key 即可）。没填 Key 时可以先看示例、记想法；碰撞、评判、每日一问都由 AI 完成。
> 🔑 **Lingguang is pure AI and needs your own API key** (DeepSeek recommended and verified; Kimi / Qwen / OpenAI / OpenRouter also supported — paste just the key in Settings). Without a key you can browse examples and capture ideas; collisions, judgement, and the daily question are all done by AI.

---

## English

Your best ideas are probably already written down — buried in notes apps, bookmarks, and chat logs you'll never reopen. Months later you stumble on an old note and realize it fits perfectly with what you're thinking about now. Nobody reminded you in time.

Lingguang fixes that: **ideas shouldn't gather dust. They should meet again, collide, and reproduce.**

- **Meet again**: one old idea resurfaces every day to meet who you are today — many breakthroughs are just an old idea colliding with a new situation.
- **Collide**: pick 2–5 ideas and make them truly collide: common thread or tension, reasoning chain, a new question, plus novelty / feasibility / excitement ratings. If there's honestly no spark, it says so instead of faking one.
- **Reproduce**: save a spark as a new idea with its lineage recorded, and watch your thinking grow generations.
- **Land it**: every idea has a status flow (fresh spark → exploring → in progress → landed / dropped), from a flash to a testable next step.

For writers, indie hackers, product people, researchers — anyone whose ideas expire in a notes app. No sign-up, no download: open the link and try a collision in 30 seconds. Your data never leaves your browser. **It is pure AI and needs your own API key** (step 4 below); without one you can still browse examples and capture ideas.

- **Capture** ideas in one line. Categories are auto-detected by default (anything you set by hand is never overwritten), with tags and a status flow (fresh spark → exploring → in progress → landed / dropped).
- **Resurface** one old idea a day, or draw a random one, and let it meet who you are today.
- **Collide** 2–5 ideas into a "spark": collision type, common thread or tension, reasoning chain, a new question, and novelty / feasibility / excitement ratings. If a combination honestly produces no spark, it says so.
- **Lineage**: save a spark as a new idea and its parent ideas are recorded; the detail view shows a lineage tree with clickable parents and children.
- **Incubation**: tap Incubate on a spark and AI designs a smallest validation step for the next 7 days (without a key it uses the spark's new question); due validations remind you on the Ideas tab.
- **Wake sleeping ideas**: ideas untouched for over 7 days get a Sleeping badge, with a reminder and one-tap random collision to wake two of them.
- **Spark search**: search sparks by keyword and filter by lit / out / saved-as-idea.
- **Judgement history**: re-judging keeps older versions, foldable in the detail view.
- **Taste learning**: "What I've learned about your taste" on the Sparks tab — AI summarizes your taste from sparks you lit or let go out, and future collisions take it into account. Re-summarize or reset anytime.
- **Weekly spark report**: AI writes a weekly report from the last 7 days of ideas and sparks (themes, progress, next-week suggestions), cached for the week and regenerable.
- **Deep dive**: chat any spark through with AI over multiple turns, then save the conclusion as a reflection or directly as a new idea.
- **Bilingual UI**: switch between 中文 and English in the header; the example ideas switch language too.

### How to use it

1. Open the [live demo](https://sirius325.github.io/lingguang-sparks/). **No account, no GitHub login, no download.**
2. **Install it**: Android Chrome — menu ⋮ → "Install app" / "Add to Home screen"; iPhone/iPad Safari — Share → "Add to Home Screen"; desktop Chrome/Edge — the install icon in the address bar. Then open it from the icon, offline included. The same steps live in Settings (⚙) inside the app.
3. Capture, resurface, and collide right away. Your data lives only in your own browser — there is no server.
4. Enable AI: In Settings (⚙) pick a provider (DeepSeek recommended; Kimi / Qwen / OpenAI / OpenRouter also supported) and paste **only your API key** — base URL and model are auto-filled; tap Test connection. Capture then auto-classifies and judges, and collisions use AI. The key stays in your browser and is never included in exports.
5. Before switching devices, use "Export JSON" in Settings; "Import JSON" on the new device restores everything.

> Note: an API key is not the same as a chat subscription — you apply for one on the model provider's platform and pay per use. The key lives only in your browser's localStorage, is never included in exports, and is sent only to the endpoint you configured. Browser-direct calls keep the key on your device: use a **low-quota, revocable** key, **never share it with anyone**, and don't save it on shared computers. Some providers block browser-direct calls (CORS); in that case, switch to a provider that allows browser calls (DeepSeek is verified; OpenRouter usually works).

### Privacy & local-first

- No accounts, no server, no tracking, no cloud sync. Ideas, sparks, and settings live in your browser's `localStorage`.
- The only network request is an AI call you trigger, sent directly to the endpoint you configured.
- Clearing site data deletes your ideas — **export backups regularly**; export/import is how you move between devices.
- Only import backup files you exported yourself and trust; never import a file from an unknown source.

### Deploy your own (GitHub Pages)

1. Fork this repo or push it to your GitHub account.
2. In the repo, go to **Settings → Pages → Source**, choose the `main` branch and root `/`, and save.
3. After a minute, open `https://<your-username>.github.io/<repo-name>/`.
4. Update the demo link at the top of this README.

Any static host works too (Netlify, Vercel, Cloudflare Pages, your own server), or just open `index.html` directly (PWA offline caching needs http/https).

### Local development

No build step, no dependencies. Clone and either:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

or open `index.html` in a browser. After changing code, bump `CACHE_VERSION` in `sw.js` to avoid stale caches.

### Tech

Vanilla HTML / CSS / JavaScript, zero dependencies, zero CDNs. Data in `localStorage`, installable PWA with offline support, dark mode follows your system.

### About

A personal project, built in collaboration with AI and maintained on a best-effort basis. Issues and suggestions are welcome; when no real spark is there, the app says so — direct feedback is appreciated in the same spirit.

Questions, ideas, or collaboration: [chaoxuan325@outlook.com](mailto:chaoxuan325@outlook.com). If Lingguang is useful to you, a Star helps more people find it.

### License

MIT — see [LICENSE](LICENSE).

---

## 中文

你有没有这种感觉：想法随手记在备忘录、收藏夹、聊天记录里，记完就沉底，再也不会打开；几个月后翻到一条旧点子，才发现它和最近在想的事正好能拼到一起——可惜当时没人提醒你。

灵光解决的就是这个：**想法不该躺着吃灰，它们应该重逢、碰撞，繁衍出新想法。**

- **重逢**：每天浮现一条旧想法，让它和今天的你相遇——很多好点子不是想出来的，是旧想法撞上新处境时冒出来的。
- **碰撞**：选 2–5 条想法，让它们真正撞一次：共同线或矛盾、推理链、新问题，还有新颖 / 可行 / 兴奋评级。撞不出火花它会诚实说撞不出，不硬凑。
- **繁衍**：火花可以存为新灵光并记录血缘，你能看见自己的想法如何一代代长出来。
- **落地**：每条想法有状态流转（灵光一闪 → 待探索 → 进行中 → 已落地 / 已放弃），从一闪念到可验证的下一步。

适合：点子很多但总沉底的人、写作者、独立开发者、产品经理、研究者——任何靠想法吃饭、又怕想法过期的人。免注册、免下载，打开链接 30 秒就能试一次碰撞；数据只存在你自己的浏览器里。**它是纯 AI 工具，需要你自己的 API Key**（见下「普通用户怎么用」第 4 步），没 Key 可以先看示例、记想法。

- **记录**：随手记一条想法，分类默认自动判断（你手动改过的不会被覆盖），带标签和状态流转（灵光一闪 → 待探索 → 进行中 → 已落地 / 已放弃）。
- **重温**：每天浮现一条旧想法，或随机抽一条，让它和今天的你相遇。
- **每日一问**：AI 每天根据你的想法问你一个问题，回答一键存为新灵光。
- **自动关联**：记下新想法时，AI 顺带检测它和旧想法的强关联（或重复），发现了就提醒你碰撞。
- **动态背景句**：输入框背景每天由 AI 根据你的想法生成一句。
- **碰撞**：选 2–5 条想法撞出「火花」——碰撞类型、共同线或矛盾、推理链、新问题，以及新颖 / 可行 / 兴奋三档评级。撞不出就诚实说撞不出。
- **血缘**：把火花存为新灵光时，母灵光会被记录下来；详情页有血缘树，母灵光和子灵光可点击跳转，想法如何繁衍一目了然。
- **孵化验证**：给火花点「孵化」，AI 生成一个 7 天内能完成的最小验证动作（没 Key 用火花的新问题），到期在灵光页提醒，验证完一键标记。
- **沉睡唤醒**：超过 7 天没动过的灵光会标「沉睡中」，灵光页顶部提醒并可一键随机碰撞两条唤醒。
- **火花搜索**：火花页可按关键词搜索，并按已点亮 / 已熄灭 / 已存为灵光筛选。
- **评判历史**：重新评判时旧版本会保留，详情页可折叠查看。
- **口味学习**：火花页「我学到了什么」——AI 根据你点亮 / 熄灭的火花总结口味偏好，之后的碰撞会参考它；可重新总结或重置。
- **每周火花报告**：AI 根据最近 7 天的灵光和火花生成周报（主题、进展、下周建议），本周内缓存，可重新生成。
- **对话深挖**：每朵火花可点「深挖」和 AI 多轮对话，聊出的结论一键回填为感想，或直接存为新灵光。
- **中英文 UI**：右上角一键切换中文 / English，示例想法也会随之切换语言。

### 普通用户怎么用

1. 打开[演示链接](https://sirius325.github.io/lingguang-sparks/)，点开就能用，**不用注册、不用 GitHub 账号、不用下载**。
2. **装到手机上**：安卓 Chrome 点右上角菜单 ⋮ →「安装应用」或「添加到主屏幕」；iPhone/iPad 用 Safari 点分享 →「添加到主屏幕」；电脑 Chrome/Edge 点地址栏的安装图标。装好后点图标打开，还能离线记录。应用内设置（⚙）里也有同样的引导。
3. 直接记录、重温、碰撞。你的数据只存在你自己的浏览器里，不经过任何服务器。
4. 开启 AI：设置（⚙）里选模型服务（推荐 DeepSeek；也支持 Kimi / 通义千问 / OpenAI / OpenRouter），**只填你的 API Key**，接口地址和模型名自动填好，点「测试连接」确认。之后记录想法自动分类评判、碰撞用 AI。Key 只存在你的浏览器里，导出数据时不会带走。
5. 换设备前在设置里「导出 JSON」备份，新设备上「导入 JSON」即可。

> 注意：API Key 和聊天会员不是一回事，需要去模型平台单独申请、按量付费。Key 只保存在你浏览器的 localStorage 里，不会随导出文件带走，也只会发往你填写的接口。浏览器直连意味着 Key 存在本机：请使用**低额度、可随时吊销**的 Key，**不要分享给任何人**，不要在公用电脑上保存。部分模型接口不允许浏览器直连（CORS），那种情况请换一个支持浏览器调用的服务（如 OpenRouter）。

### 隐私与本地优先

- 无账号、无服务器、无追踪、无云同步。所有想法、火花和设置都存在浏览器的 `localStorage` 里。
- 唯一的网络请求是你主动触发的 AI 调用，直接发往你填写的接口地址。
- 清除浏览器站点数据会删掉你的想法——请**定期导出备份**，换设备靠导出/导入。
- 导入时只使用你自己导出、你信任的备份文件，不要导入来历不明的文件。

### 自己部署（GitHub Pages）

1. Fork 或把本仓库推到你的 GitHub。
2. 仓库 **Settings → Pages → Source** 选择 `main` 分支、根目录 `/`，保存。
3. 一分钟后访问 `https://<你的用户名>.github.io/<仓库名>/`。
4. 把演示链接更新到本 README 顶部。

也可以部署到任意静态托管（Netlify、Vercel、Cloudflare Pages、自己的服务器），或直接双击 `index.html` 离线使用（PWA 离线缓存需要 http/https）。

### 本地开发

无构建步骤、无依赖。克隆后任选一种：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

或直接用浏览器打开 `index.html`。改完代码后记得把 `sw.js` 里的 `CACHE_VERSION` 加一，避免旧缓存。

### 技术

原生 HTML / CSS / JavaScript，零依赖、零 CDN。数据存 `localStorage`，PWA 可安装、离线可用，深色模式跟随系统。

### 关于这个项目

这是个人项目，与 AI 协作开发，尽力维护但不保证回复时效。欢迎提 issue 和建议；撞不出火花的时候它会老实说撞不出，也希望反馈同样直接。

有问题、想法或合作意向，可以联系作者：[chaoxuan325@outlook.com](mailto:chaoxuan325@outlook.com)。如果灵光对你有用，欢迎给仓库一个 Star，让更多人看见它。

### 许可证

MIT，见 [LICENSE](LICENSE)。

---
