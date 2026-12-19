# Security / 安全

Lingguang is local-first: there is no server, no account, and no tracking.
Your ideas, sparks, settings, and API key live only in your browser's
`localStorage`. The only network request is an AI call you trigger, sent
directly to the endpoint you configured; exports never include your API key.

灵光是本地优先应用：没有服务器、没有账号、没有追踪。你的想法、火花、
设置和 API Key 只存在浏览器的 `localStorage` 里；唯一的网络请求是你主动
触发的 AI 调用，导出文件永不包含 API Key。

## Reporting / 报告问题

If you find a security issue, please open a GitHub issue describing it —
without including any real API key, personal data, or exported backup file.
If the repository has private vulnerability reporting enabled, prefer that
for anything sensitive.

发现安全问题请在 GitHub 开 issue 说明——不要附上真实 API Key、个人数据
或导出的备份文件。若仓库开启了私密漏洞报告，敏感问题请优先走该通道。

## Good practice / 使用建议

- Use a low-quota, revocable API key; never share it; don't save it on shared computers.
- Only import backup files you exported yourself and trust.
- Export backups regularly: clearing site data deletes everything stored locally.
- 请使用低额度、可吊销的 API Key，不要分享，不要存在公用电脑上。
- 只导入自己导出、自己信任的备份文件。
- 定期导出备份：清除站点数据会删掉本地全部内容。
