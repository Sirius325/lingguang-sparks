"use strict";
/* Lingguang — local-first idea capture & sparks. No build step, no dependencies. */
const APP_VERSION = "v0.4.0";

const I18N = {
  zh: {
    tagline: "AI 驱动 · 让想法相遇，碰撞出火花",
    titleIdeas: "刚刚那一闪，别让它溜走。",
    titleSparks: "让灵光，撞出火花。",
    settings: "设置",
    firstRun: "灵光是 AI 驱动的想法工具：想法记完就沉底？它让旧想法每天和你重逢，还能选几条撞出新火花。完整体验需要你自己的 API Key（DeepSeek / Kimi / 通义千问 / OpenAI 等任选，点下面按钮只填 Key 即可），之后记录自动分类评判、碰撞用 AI。没 Key 可以先看示例火花、记下自己的想法。下面是示例想法（可删）。数据只存在这个浏览器里，不上传、无账号；请定期导出备份。",
    setupAi: "🔑 填 API Key，开启 AI",
    trySpark: "试一次碰撞",
    writeFirst: "记我的第一条",
    gotIt: "知道了",
    captureLabel: "记一条灵光",
    category: "分类",
    tags: "标签（逗号分隔，可选）",
    tagsPlaceholder: "如：社区, 习惯",
    saveIdea: "保存",
    resurfaceTitle: "今日重温",
    randomOne: "随机一条",
    backToToday: "回到今日",
    ideasTitle: "我的灵光",
    selectMode: "多选",
    exitSelectMode: "退出多选",
    searchPlaceholder: "搜索想法…", sparkSearchPlaceholder: "搜索火花…", sparkAll: "全部火花", sparkLit: "已点亮", sparkOut: "已熄灭", sparkSaved: "已存为灵光", noSparkMatch: "没有符合的火花",
    allCategories: "全部分类",
    allStatuses: "全部状态",
    selectedCount: "已选 {n} 条",
    batchDelete: "批量删除",
    cancel: "取消",
    emptyIdeas: "还没有灵光。把刚才闪过的那个念头写下来吧。",
    emptyFiltered: "没有符合条件的灵光，换个筛选试试。",
    demoBadge: "示例",
    fromSpark: "由火花诞生",
    delete: "删除",
    openDetail: "打开详情",
    confirmDeleteIdea: "删除这条灵光？此操作不可撤销。",
    confirmBatchDelete: "删除选中的 {n} 条灵光？此操作不可撤销。",
    ideaSaved: "已保存 ✦",
    ideaDeleted: "已删除",
    batchDeleted: "已删除 {n} 条",
    cat_auto: "✦ 自动",
    cat_product: "产品工具",
    cat_life: "生活",
    cat_learning: "学习成长",
    cat_work: "工作事业",
    cat_creative: "创作",
    cat_uncategorized: "待分类",
    status_fresh: "灵光一闪",
    status_exploring: "待探索",
    status_progress: "进行中",
    status_landed: "已落地",
    status_dropped: "已放弃",
    collideTitle: "让想法碰撞",
    collideHint: "去灵光页长按多选 2–5 条，点「碰撞出火花」自己撞。或者在这里随便撞一组，交给缘分。",
    collide: "碰撞出火花",
    surprise: "随机碰撞", pickIdeas: "手动选择",
    aiModeOn: "已配置 AI：将调用你自己的模型生成火花。",
    aiModeOff: "未配置 AI：碰撞需要你的 API Key（设置里只填 Key）。示例火花在下方历史里。",
    importSpark: "导入为火花",
    sparkHistory: "火花历史",
    emptySparks: "还没有火花。选两条灵光，撞一下试试。",
    needTwoIdeas: "至少需要 2 条灵光才能碰撞。",
    pickRange: "请选择 2–5 条灵光。",
    maxPick: "最多选 5 条。",
    sparkType: "碰撞类型",
    commonThread: "共同线 / 矛盾",
    reasoning: "推理链",
    newQuestion: "新问题",
    ratingNovelty: "新颖",
    ratingFeasibility: "可行",
    ratingExcitement: "兴奋",
    level_low: "低",
    level_med: "中",
    level_high: "高",
    fromIdeas: "来自",
    lightUp: "点亮",
    letGoOut: "熄灭",
    saveAsIdea: "存为新灵光", shareCard: "分享卡",
    savedAsIdea: "已存为灵光",
    confirmDeleteSpark: "删除这朵火花？参与碰撞的灵光不会被删除。",
    sparkDeleted: "火花已删除",
    sparkSavedIdea: "已存为新灵光，血缘已记录 ✦",
    noSparkTitle: "这次没有撞出火花",
    aiGenerated: "AI 生成",
    exampleSpark: "示例",
    detailTitle: "灵光详情",
    ideaText: "想法",
    status: "状态",
    lineage: "血缘",
    lineageParents: "由这朵火花的母灵光诞生：",
    lineageChildren: "它繁衍出的子灵光：",
    lineageSelf: "这条灵光",
    incubate: "孵化",
    incubating: "孵化中",
    incubationAction: "最小验证动作",
    incubationDueDays: "还剩 {n} 天",
    incubationOverdue: "已到期，验证了吗？",
    incubationDoneBtn: "完成验证",
    incubationDone: "已完成验证 ✓",
    incubationReminderTitle: "孵化到期",
    incubationReminderText: "有 {n} 朵火花的验证到期了，去火花页看看结果。",
    sleepingBadge: "沉睡中",
    sleepingTitle: "沉睡唤醒",
    sleepingText: "有 {n} 条灵光超过 7 天没动过了，让它们撞一次醒醒？",
    sleepingCollide: "随机碰撞两条",
    judgementHistory: "评判历史（{n} 个旧版本）",
    tasteTitle: "我学到了什么",
    tasteEmpty: "点亮或熄灭几朵火花后，AI 能从你的选择里总结口味偏好，之后的碰撞会参考它。",
    tasteCounts: "已点亮 {lit} 朵 · 已熄灭 {out} 朵",
    tasteGenerate: "让 AI 总结我的口味",
    tasteRegenerate: "重新总结",
    tasteReset: "重置",
    tasteResetDone: "口味已重置",
    tasteUpdated: "更新于 {date}",
    tasteNeedKey: "填了 API Key 后，AI 能根据你点亮 / 熄灭的火花总结口味偏好。",
    weeklyTitle: "每周火花报告",
    weeklyGenerate: "生成本周报告",
    weeklyRegenerate: "重新生成",
    weeklyLocked: "填了 API Key 后，AI 会根据最近 7 天的灵光和火花生成周报：主题、进展和下周建议。",
    weeklyEmpty: "最近 7 天还没有新的灵光或火花，先记一条、撞一次再来生成周报。",
    weeklyCached: "本周报告 · {date}",
    deepDive: "深挖",
    deepDiveTitle: "深挖这朵火花",
    deepDiveHint: "和 AI 聊聊这朵火花：追问、反驳、找盲点。聊出的结论可以回填为感想，或直接存为新灵光。",
    deepDivePlaceholder: "追问一句…",
    deepDiveSend: "发送",
    deepDiveSaveNote: "回填为感想",
    deepDiveSaveIdea: "存为新灵光",
    deepDiveSavedNote: "已回填为感想 ✦",
    deepDiveNeedChat: "先和 AI 聊出一条结论，再回填或保存。",
    deepDiveYou: "你",
    deepDiveAi: "AI",
    judgement: "AI 评判",
    judgeValue: "价值判断",
    judgeReasons: "理由",
    judgeRisks: "风险与盲点",
    judgeNext: "下一步最小行动",
    aiJudge: "AI 分类 + 评判",
    notes: "感想时间线",
    addNotePlaceholder: "追加一条感想…",
    addNote: "追加",
    saveChanges: "保存修改",
    changesSaved: "已保存",
    settingsTitle: "设置",
    aiSettings: "AI 设置（可选）",
    aiSettingsHelp: "选一个模型服务、只填你的 API Key，记录时自动分类评判、碰撞时用 AI——和随身助手一样。没填 Key 时可以先看示例、记想法，AI 功能会引导你填 Key。",
    dailyTitle: "每日一问",
    dailyLocked: "填了 API Key 后，AI 每天根据你的想法问你一个问题。回答一键存为新灵光。",
    dailySetup: "🔑 填 API Key，开启每日一问",
    dailyLoading: "AI 正在为你出题…",
    dailyAnswerPlaceholder: "写下你的回答…",
    dailySave: "存为灵光",
    dailyChange: "换一问",
    dailyAnswered: "今天已回答 ✓ 明天再来",
    relationTitle: "发现强关联", duplicateTitle: "发现重复", mergeBtn: "合并", keepBtn: "保留", merged: "已合并",
    relationText: "新想法和「{old}」强关联：{reason}",
    relationCollide: "让它们碰撞",
    duplicateText: "这条和「{old}」很像，可能是重复记录。",
    dismiss: "忽略",
    needKeyForAi: "灵光是纯 AI 工具：碰撞、评判、每日一问都需要你的 API Key。先填 Key 吧。",
    aiProvider: "模型服务",
    getKey: "还没有 Key？去这里申请（通常几分钟，充少量额度即可）",
    aiAdvanced: "高级：接口地址与模型名（已按所选服务自动填好）",
    testAi: "测试连接",
    aiTesting: "正在测试连接…",
    aiTestOk: "连接成功，AI 已就绪：记录自动分类评判，碰撞用 AI。",
    aiTestFail: "连接失败：{msg}。有些服务不允许浏览器直连，请换一个服务试试。",
    aiAutoJudged: "已保存，AI 已分类评判",
    aiAutoFailed: "已保存（AI 评判失败，先用本地分类）",
    apiBase: "接口地址（Base URL）",
    apiModel: "模型名",
    apiKey: "API Key",
    apiKeyWarning: "⚠ Key 只保存在这个浏览器的 localStorage 里，不会随导出文件带走，也不会发给除你填写的接口之外的任何地方。浏览器直连意味着 Key 存在本机：请使用低额度、可随时吊销的 Key，不要分享给任何人，也不要在公用电脑上保存。",
    saveAi: "保存 AI 设置",
    clearKey: "清除 Key",
    aiSaved: "AI 设置已保存",
    keyCleared: "Key 已清除",
    dataSettings: "数据",
    dataHelp: "所有数据只存在这个浏览器里，没有账号、没有云同步。清除站点数据会删掉全部灵光和火花，请定期导出备份；换设备时用导出/导入搬家。",
    exportData: "导出 JSON",
    importData: "导入 JSON",
    resetDemo: "恢复示例数据",
    clearAll: "清空全部数据",
    confirmImport: "导入会替换当前全部灵光和火花。只导入你自己导出、你信任的备份文件，继续？",
    confirmReset: "恢复示例数据会替换当前全部灵光和火花，继续？",
    confirmClear: "清空全部灵光和火花？此操作不可撤销（API Key 不受影响，可在上方单独清除）。",
    importedOk: "导入成功",
    importFailed: "导入失败：文件格式不正确。",
    resetOk: "已恢复示例数据",
    clearedOk: "已清空",
    helpTitle: "怎么用",
    help1: "1. 在「灵光」页随手记录想法，分类默认自动判断，你手动改过的不会被覆盖。",
    help2: "2. 每天回来重温一条旧想法，或随机抽一条，让它和今天的你相遇。",
    help3: "3. 在「火花」页选 2–5 条想法碰撞，看新颖 / 可行 / 兴奋评级，把有感觉的火花存为新灵光。",
    help4: "4. 灵光是纯 AI 工具：碰撞、评判、每日一问需要你自己的 API Key（设置里选服务、只填 Key）。",
    contactAuthor: "有问题或想法？联系作者",
    shareApp: "分享灵光给朋友",
    updateReady: "新版已准备好，保存当前输入后刷新即可更新。",
    shareText: "灵光 Lingguang — 记录想法，让它们碰撞出火花。免注册，数据只存自己浏览器里。",
    linkCopied: "链接已复制，去分享吧",
    installTitle: "安装到手机 / 电脑",
    installIntro: "把灵光装到主屏幕，点图标就能打开，还能离线记录：",
    installAndroid: "安卓（Chrome）：点浏览器右上角菜单 ⋮，选「安装应用」或「添加到主屏幕」。",
    installIos: "iPhone / iPad（Safari）：点分享按钮，选「添加到主屏幕」。",
    installDesktop: "电脑（Chrome / Edge）：点地址栏右侧的安装图标，或菜单里的「安装灵光」。",
    installBtn: "安装灵光",
    installAlready: "你已经在用安装版打开灵光了 ✦",
    installDone: "安装完成，去主屏幕找灵光吧 ✦",
    firstRunInstall: "小提示：可以把灵光装到手机主屏幕，点图标就能打开、离线也能记。方法在设置（⚙）的「安装到手机 / 电脑」里。",
    importWarning: "导入只应使用你自己导出、你信任的备份文件；来历不明的文件不要导入。",
    aiWorking: "AI 思考中…",
    aiErrorNetwork: "调用失败：网络错误或该接口不允许浏览器直连（CORS）。可以换一个支持浏览器调用的接口，请换一个支持浏览器调用的服务。",
    aiErrorAuth: "调用失败：Key 无效或没有权限（401/403），请检查 Key 和模型名。",
    aiErrorGeneric: "调用失败：{msg}",
    aiBadJson: "AI 返回的内容无法解析，请重试。",
    needAiConfig: "请先在设置里选模型服务并填 API Key。",
    close: "关闭",
    tabIdeas: "灵光",
    tabSparks: "火花",
    promptWithIdea1: "「{s}」——它今天想和哪条旧想法见面？",
    promptWithIdea2: "如果「{s}」是对的，接下来会发生什么？",
    promptWithIdea3: "把「{s}」再往前推一步，会变成什么？",
    promptGeneric1: "刚才闪过的那个念头，别让它跑了…",
    promptGeneric2: "有什么事，你一直觉得「应该有人做」？",
    promptGeneric3: "今天遇到的哪个小麻烦，值得被重新设计？",
    promptGeneric4: "如果不用考虑面子，你最想试什么？",
    promptGeneric5: "哪个旧想法，值得今天再看一眼？",
    promptGeneric6: "把两个不相干的东西放在一起，会发生什么？"
  },
  en: {
    tagline: "AI-powered · Where ideas meet and spark new ones",
    titleIdeas: "Catch that flash.",
    titleSparks: "Let ideas spark.",
    settings: "Settings",
    firstRun: "Lingguang is an AI-powered idea tool: ideas get buried after you write them down, so it resurfaces one old idea a day and lets you collide a few into new sparks. The full experience needs your own API key (DeepSeek / Kimi / Qwen / OpenAI and more — tap below and paste just the key); then capture auto-classifies and judges, and collisions use AI. No key yet? Browse the example spark and capture your own ideas first. Examples below are deletable. Your data stays in this browser — export backups regularly.",
    setupAi: "🔑 Add API key to enable AI",
    trySpark: "Try a collision",
    writeFirst: "Write my first idea",
    gotIt: "Got it",
    captureLabel: "Capture a spark of an idea",
    category: "Category",
    tags: "Tags (comma-separated, optional)",
    tagsPlaceholder: "e.g. community, habits",
    saveIdea: "Save",
    resurfaceTitle: "Resurface today",
    randomOne: "Random one",
    backToToday: "Back to today",
    ideasTitle: "My ideas",
    selectMode: "Select",
    exitSelectMode: "Exit select",
    searchPlaceholder: "Search ideas…", sparkSearchPlaceholder: "Search sparks…", sparkAll: "All sparks", sparkLit: "Lit", sparkOut: "Out", sparkSaved: "Saved as idea", noSparkMatch: "No matching sparks",
    allCategories: "All categories",
    allStatuses: "All statuses",
    selectedCount: "{n} selected",
    batchDelete: "Delete selected",
    cancel: "Cancel",
    emptyIdeas: "No ideas yet. Write down that thought that just flashed by.",
    emptyFiltered: "Nothing matches. Try a different filter.",
    demoBadge: "Demo",
    fromSpark: "Born from a spark",
    delete: "Delete",
    openDetail: "Open details",
    confirmDeleteIdea: "Delete this idea? This cannot be undone.",
    confirmBatchDelete: "Delete the {n} selected ideas? This cannot be undone.",
    ideaSaved: "Saved ✦",
    ideaDeleted: "Deleted",
    batchDeleted: "Deleted {n} ideas",
    cat_auto: "✦ Auto",
    cat_product: "Product & tools",
    cat_life: "Life",
    cat_learning: "Learning",
    cat_work: "Work",
    cat_creative: "Creative",
    cat_uncategorized: "Uncategorized",
    status_fresh: "Fresh spark",
    status_exploring: "Exploring",
    status_progress: "In progress",
    status_landed: "Landed",
    status_dropped: "Dropped",
    collideTitle: "Collide ideas",
    collideHint: "Long-press ideas on the Ideas tab, pick 2–5, and tap Make a spark. Or collide a random set here.",
    collide: "Make a spark",
    surprise: "Random collide", pickIdeas: "Pick manually",
    aiModeOn: "AI is configured: sparks will use your own model.",
    aiModeOff: "No AI yet: collisions need your API key (paste just the key in Settings). The example spark is in the history below.",
    importSpark: "Import as spark",
    sparkHistory: "Spark history",
    emptySparks: "No sparks yet. Pick two ideas and collide them.",
    needTwoIdeas: "You need at least 2 ideas to collide.",
    pickRange: "Please pick 2–5 ideas.",
    maxPick: "Pick at most 5.",
    sparkType: "Collision type",
    commonThread: "Common thread / tension",
    reasoning: "Reasoning chain",
    newQuestion: "New question",
    ratingNovelty: "Novelty",
    ratingFeasibility: "Feasibility",
    ratingExcitement: "Excitement",
    level_low: "Low",
    level_med: "Med",
    level_high: "High",
    fromIdeas: "From",
    lightUp: "Light up",
    letGoOut: "Let go out",
    saveAsIdea: "Save as idea", shareCard: "Share card",
    savedAsIdea: "Saved as idea",
    confirmDeleteSpark: "Delete this spark? The parent ideas will not be deleted.",
    sparkDeleted: "Spark deleted",
    sparkSavedIdea: "Saved as a new idea, lineage recorded ✦",
    noSparkTitle: "No spark this time",
    aiGenerated: "AI generated",
    exampleSpark: "Example",
    detailTitle: "Idea details",
    ideaText: "Idea",
    status: "Status",
    lineage: "Lineage",
    lineageParents: "Born from a spark of these parent ideas:",
    lineageChildren: "Ideas it gave rise to:",
    lineageSelf: "This idea",
    incubate: "Incubate",
    incubating: "Incubating",
    incubationAction: "Smallest validation step",
    incubationDueDays: "{n} day(s) left",
    incubationOverdue: "Due — did you validate it?",
    incubationDoneBtn: "Mark validated",
    incubationDone: "Validated ✓",
    incubationReminderTitle: "Incubation due",
    incubationReminderText: "{n} spark validation(s) are due. Check them on the Sparks tab.",
    sleepingBadge: "Sleeping",
    sleepingTitle: "Wake sleeping ideas",
    sleepingText: "{n} idea(s) untouched for over 7 days. Collide two to wake them?",
    sleepingCollide: "Collide two at random",
    judgementHistory: "Judgement history ({n} older)",
    tasteTitle: "What I've learned about your taste",
    tasteEmpty: "Light up or let go out a few sparks, and AI can summarize your taste from those choices. Future collisions will take it into account.",
    tasteCounts: "{lit} lit · {out} out",
    tasteGenerate: "Summarize my taste with AI",
    tasteRegenerate: "Summarize again",
    tasteReset: "Reset",
    tasteResetDone: "Taste reset",
    tasteUpdated: "Updated {date}",
    tasteNeedKey: "Add your API key and AI can summarize your taste from the sparks you lit or let go out.",
    weeklyTitle: "Weekly spark report",
    weeklyGenerate: "Generate this week's report",
    weeklyRegenerate: "Regenerate",
    weeklyLocked: "Add your API key and AI will write a weekly report from the last 7 days of ideas and sparks: themes, progress, and next week's suggestions.",
    weeklyEmpty: "No new ideas or sparks in the last 7 days yet. Capture one and collide once, then come back for the report.",
    weeklyCached: "This week's report · {date}",
    deepDive: "Deep dive",
    deepDiveTitle: "Deep-dive this spark",
    deepDiveHint: "Talk this spark through with AI: push back, probe, find blind spots. Save the conclusion as a reflection, or directly as a new idea.",
    deepDivePlaceholder: "Ask a follow-up…",
    deepDiveSend: "Send",
    deepDiveSaveNote: "Save as reflection",
    deepDiveSaveIdea: "Save as new idea",
    deepDiveSavedNote: "Saved as a reflection ✦",
    deepDiveNeedChat: "Chat with AI to reach a conclusion first, then save it.",
    deepDiveYou: "You",
    deepDiveAi: "AI",
    judgement: "AI judgement",
    judgeValue: "Value",
    judgeReasons: "Reasons",
    judgeRisks: "Risks & blind spots",
    judgeNext: "Smallest next step",
    aiJudge: "AI classify + judge",
    notes: "Reflections",
    addNotePlaceholder: "Add a reflection…",
    addNote: "Add",
    saveChanges: "Save changes",
    changesSaved: "Saved",
    settingsTitle: "Settings",
    aiSettings: "AI settings (optional)",
    aiSettingsHelp: "Pick a model provider and paste only your API key: capture auto-classifies and judges, collisions use AI. Without a key you can browse examples and capture ideas; AI features will guide you to add one.",
    dailyTitle: "Daily question",
    dailyLocked: "Add your API key and AI will ask you one question a day, based on your own ideas. Save your answer as a new idea in one tap.",
    dailySetup: "🔑 Add API key for the daily question",
    dailyLoading: "AI is writing your question…",
    dailyAnswerPlaceholder: "Write your answer…",
    dailySave: "Save as idea",
    dailyChange: "New question",
    dailyAnswered: "Answered today ✓ Come back tomorrow",
    relationTitle: "Strong connection found", duplicateTitle: "Duplicate found", mergeBtn: "Merge", keepBtn: "Keep both", merged: "Merged",
    relationText: "Your new idea connects strongly with \u201c{old}\u201d: {reason}",
    relationCollide: "Collide them",
    duplicateText: "This looks a lot like \u201c{old}\u201d — it may be a duplicate.",
    dismiss: "Dismiss",
    needKeyForAi: "Lingguang is pure AI: collisions, judgement, and the daily question need your API key. Add it first.",
    aiProvider: "Model provider",
    getKey: "No key yet? Get one here (a few minutes, small top-up is enough)",
    aiAdvanced: "Advanced: base URL and model (auto-filled for the chosen provider)",
    testAi: "Test connection",
    aiTesting: "Testing connection…",
    aiTestOk: "Connected. AI is ready: capture auto-classifies and judges, collisions use AI.",
    aiTestFail: "Connection failed: {msg}. Some providers block browser-direct calls; try another provider.",
    aiAutoJudged: "Saved — AI classified and judged it",
    aiAutoFailed: "Saved (AI judgement failed; local classification kept)",
    apiBase: "Base URL",
    apiModel: "Model",
    apiKey: "API key",
    apiKeyWarning: "⚠ Your key is stored only in this browser's localStorage, is never included in exports, and is sent nowhere except the endpoint you configured. Browser-direct calls keep the key on this device: use a low-quota, revocable key, never share it with anyone, and don't save it on shared computers.",
    saveAi: "Save AI settings",
    clearKey: "Clear key",
    aiSaved: "AI settings saved",
    keyCleared: "Key cleared",
    dataSettings: "Data",
    dataHelp: "Everything lives in this browser only — no account, no cloud sync. Clearing site data deletes all ideas and sparks, so export backups regularly; use export/import to move between devices.",
    exportData: "Export JSON",
    importData: "Import JSON",
    resetDemo: "Reset demo data",
    clearAll: "Clear all data",
    confirmImport: "Importing replaces all current ideas and sparks. Only import a backup you exported yourself and trust. Continue?",
    confirmReset: "Resetting demo data replaces all current ideas and sparks. Continue?",
    confirmClear: "Clear all ideas and sparks? This cannot be undone. (Your API key is unaffected; clear it separately above.)",
    importedOk: "Import successful",
    importFailed: "Import failed: invalid file format.",
    resetOk: "Demo data restored",
    clearedOk: "Cleared",
    helpTitle: "How it works",
    help1: "1. Capture ideas on the Ideas tab. Categories are auto-detected by default; anything you set by hand is never overwritten.",
    help2: "2. Resurface one old idea a day, or draw a random one, and let it meet who you are today.",
    help3: "3. On the Sparks tab, collide 2–5 ideas, check novelty / feasibility / excitement, and save the sparks that glow as new ideas.",
    help4: "4. Lingguang is pure AI: collisions, judgement, and the daily question need your own API key (pick a provider in Settings, paste just the key).",
    contactAuthor: "Questions or ideas? Contact the author",
    shareApp: "Share Lingguang",
    updateReady: "A new version is ready. Save what you are writing, then refresh to update.",
    shareText: "Lingguang — capture ideas and let them collide into sparks. No sign-up; data stays in your browser.",
    linkCopied: "Link copied — go share it",
    installTitle: "Install on phone / computer",
    installIntro: "Install Lingguang to your home screen to open it with one tap and capture ideas offline:",
    installAndroid: "Android (Chrome): tap the browser menu ⋮ and choose \u201cInstall app\u201d or \u201cAdd to Home screen\u201d.",
    installIos: "iPhone / iPad (Safari): tap Share, then \u201cAdd to Home Screen\u201d.",
    installDesktop: "Computer (Chrome / Edge): click the install icon in the address bar, or \u201cInstall Lingguang\u201d in the menu.",
    installBtn: "Install Lingguang",
    installAlready: "You are already using the installed app ✦",
    installDone: "Installed — find Lingguang on your home screen ✦",
    firstRunInstall: "Tip: install Lingguang to your home screen for one-tap access and offline capture. Steps are in Settings (⚙) under \u201cInstall on phone / computer\u201d.",
    importWarning: "Only import backup files you exported yourself and trust; never import a file from an unknown source.",
    aiWorking: "AI is thinking…",
    aiErrorNetwork: "Call failed: network error or this endpoint blocks browser calls (CORS). Try a provider that allows browser calls.",
    aiErrorAuth: "Request failed: invalid key or no permission (401/403). Check your key and model name.",
    aiErrorGeneric: "Request failed: {msg}",
    aiBadJson: "Could not parse the AI response. Please retry.",
    needAiConfig: "Pick a provider and paste your API key in Settings first.",
    close: "Close",
    tabIdeas: "Ideas",
    tabSparks: "Sparks",
    promptWithIdea1: "“{s}” — which old idea should it meet today?",
    promptWithIdea2: "If “{s}” is right, what happens next?",
    promptWithIdea3: "Push “{s}” one step further — what does it become?",
    promptGeneric1: "That thought that just flashed by — don't let it escape…",
    promptGeneric2: "What keeps making you think “someone should build this”?",
    promptGeneric3: "Which small annoyance today deserves a redesign?",
    promptGeneric4: "If embarrassment weren't a factor, what would you try?",
    promptGeneric5: "Which old idea deserves another look today?",
    promptGeneric6: "What happens when you put two unrelated things side by side?"
  }
};

const CATEGORIES = ["product", "life", "learning", "work", "creative", "uncategorized"];
const STATUSES = ["fresh", "exploring", "progress", "landed", "dropped"];
const STORE_KEY = "lingguang.v1";
const API_KEY_STORE = "lingguang.apiKey";

function seedData() {
  const now = Date.now();
  const day = 86400000;
  const mk = (id, zh, en, category, tagsZh, tagsEn, status, daysAgo) => ({
    id, text: "", textZh: zh, textEn: en, category, categoryManual: false,
    tags: [], tagsZh, tagsEn, status, isSeed: true, parents: [], notes: [],
    judgement: null, createdAt: now - daysAgo * day, updatedAt: now - daysAgo * day
  });
  const ideas = [
    mk("seed-shower-bug",
      "洗澡时想通了卡三天的 bug：原来离开问题，答案自己会来。以后卡住超过一小时，就先去散步或洗澡，不硬耗。",
      "Solved a three-day bug in the shower: step away from the problem and the answer comes on its own. Stuck for over an hour? Walk or shower first, don't grind.",
      "work", ["卡住", "留白"], ["stuck", "space"], "fresh", 6),
    mk("seed-fear-blank",
      "地铁上发现大家都在刷手机：不是无聊，是怕空白。哪怕等红灯的 30 秒也要填满——空白什么时候变得这么可怕了？",
      "On the subway everyone is on their phone: not boredom, but fear of blankness. Even 30 seconds at a red light must be filled — when did empty moments get so scary?",
      "life", ["观察", "手机"], ["observation", "phone"], "exploring", 5),
    mk("seed-mom-phone",
      "教我妈用手机时想到的：她不是学不会，是字太小、步骤太多。给爸妈做的功能，按钮要大、一步到位，最好能语音。",
      "Teaching my mom to use her phone: it's not that she can't learn — the text is small and there are too many steps. For parents: big buttons, one step, voice if possible.",
      "product", ["爸妈", "易用"], ["parents", "usability"], "fresh", 4),
    mk("seed-save-not-learn",
      "读到一句话被击中：「收藏不等于学会。」我收藏了几百篇文章，真正记住的没几篇。以后收藏前先用自己的话复述一遍，复述不出就不收藏。",
      "A line that hit me: “Saving is not learning.” I've bookmarked hundreds of articles and remember almost none. New rule: retell it in my own words first, or don't save it.",
      "learning", ["收藏", "复述"], ["bookmarks", "retell"], "progress", 3),
    mk("seed-leftover-recipes",
      "做饭时的剩菜盲盒：冰箱里剩三种食材，随机生成一道没做过的新菜，专治“不知道吃什么”。",
      "Leftover mystery-box cooking: three things left in the fridge become a dish I've never made — a cure for “what's for dinner?”",
      "creative", ["做饭", "随机"], ["cooking", "random"], "fresh", 2),
    mk("seed-bedtime-melody",
      "睡前冒出的旋律：哼出来录下来，明天听听还成立吗。很多好东西都是在半梦半醒时来的，醒来就忘。",
      "A melody that showed up before sleep: hum it, record it, check tomorrow if it still holds. The good stuff comes half-asleep — and vanishes by morning.",
      "creative", ["旋律", "睡前"], ["melody", "bedtime"], "fresh", 1)
  ];
  const sparks = [{
    id: "seed-spark-1",
    parentIds: ["seed-shower-bug", "seed-fear-blank"],
    isSeed: true,
    typeZh: "共同线", typeEn: "Common thread",
    threadZh: "洗澡时想通问题，和人们害怕空白，说的是同一件事：灵光不是想出来的，是留白时自己浮上来的。",
    threadEn: "Solving it in the shower and fearing blank moments are the same story: insights aren't forced — they surface when there's space.",
    reasoningZh: "卡住时硬耗没有用，离开问题答案才来；可我们把每个空白都用手机填满，等于亲手关掉了答案浮上来的通道。记录工具的第一件事，也许是帮人守住空白。",
    reasoningEn: "Grinding while stuck doesn't work; stepping away lets the answer arrive. But filling every blank with a phone closes the very channel answers surface through. Maybe a capture tool's first job is guarding the blank.",
    questionZh: "如果每天故意留 10 分钟什么都不做、不看手机，你的脑子会自己冒出什么？",
    questionEn: "If you kept 10 phone-free blank minutes a day, what would your mind surface on its own?",
    ratings: { novelty: "high", feasibility: "high", excitement: "high" },
    feedback: null, source: "seed", savedIdeaId: null,
    createdAt: now - 12 * 3600000
  }];
  return { ideas, sparks };
}

function defaultState() {
  const browserLang = (typeof navigator !== "undefined" && navigator.language || "zh").toLowerCase();
  const seed = seedData();
  return {
    lang: browserLang.startsWith("zh") ? "zh" : "en",
    tab: "ideas",
    ideas: seed.ideas,
    sparks: seed.sparks,
    settings: { base: "", model: "", provider: "deepseek" },
    firstRunDismissed: false,
    daily: null, bgLine: null, relation: null, relationSeen: true, seedVersion: 2,
    taste: null, weekly: null
  };
}

let state = defaultState();
let selectMode = false;
let selectedIdeaIds = new Set();
let collidePicked = new Set();
let resurfaceId = null;
let resurfaceIsRandom = false;
let detailIdeaId = null;
let deepDiveSparkId = null;
let deepDiveMessages = [];
let deepDiveBusy = false;
let deferredInstallPrompt = null;

function isStandalone() {
  try {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  } catch (e) { return false; }
}
function renderInstallGuide() {
  const standalone = isStandalone();
  $("installTitle").textContent = t("installTitle");
  const lines = standalone
    ? [t("installAlready")]
    : [t("installIntro"), t("installAndroid"), t("installIos"), t("installDesktop")];
  $("installBody").innerHTML = lines.map(s => `<p>${escapeHtml(s)}</p>`).join("");
  const showBtn = Boolean(deferredInstallPrompt) && !standalone;
  $("installBtn").hidden = !showBtn;
  $("installBtn").textContent = t("installBtn");
  $("installBtnSettings").hidden = !showBtn;
  $("installBtnSettings").textContent = t("installBtn");
  $("firstRunInstall").textContent = standalone ? "" : t("firstRunInstall");
  $("firstRunInstall").hidden = standalone;
}
async function promptInstall() {
  if (!deferredInstallPrompt) return;
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  renderInstallGuide();
  try {
    promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice && choice.outcome === "accepted") toast(t("installDone"));
  } catch (e) { /* user dismissed or browser declined */ }
}
const sessionPrompt = {};

function t(key, vars) {
  let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
  if (vars) for (const k of Object.keys(vars)) s = s.split("{" + k + "}").join(String(vars[k]));
  return s;
}
function uid() { return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8); }
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function ideaText(idea) {
  if (idea.isSeed) return state.lang === "zh" ? (idea.textZh || idea.text) : (idea.textEn || idea.text);
  return idea.text || "";
}
function ideaTags(idea) {
  if (idea.isSeed && (!idea.tags || idea.tags.length === 0)) {
    return state.lang === "zh" ? (idea.tagsZh || []) : (idea.tagsEn || []);
  }
  return idea.tags || [];
}
function sparkField(spark, field) {
  const v = state.lang === "zh" ? spark[field + "Zh"] : spark[field + "En"];
  if (v) return v;
  return spark[field] || "";
}
function shortText(s, n) {
  s = String(s || "").trim();
  return s.length > n ? s.slice(0, n) + "…" : s;
}
function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString(state.lang === "zh" ? "zh-CN" : "en-US",
      { month: "short", day: "numeric" });
  } catch (e) { return ""; }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.ideas) && Array.isArray(parsed.sparks)) {
      state = Object.assign(defaultState(), parsed);
      state.settings = Object.assign({ base: "", model: "" }, parsed.settings || {});
      if ((parsed.seedVersion || 1) < 2) {
        const seed = seedData();
        const oldSeedIds = ["seed-tool-library","seed-walking-meetings","seed-plant-swap","seed-teach-to-learn","seed-quiet-hours"];
        state.ideas = state.ideas.filter(i => !oldSeedIds.includes(i.id) && i.id !== "seed-leftover-recipes");
        state.sparks = state.sparks.filter(sp => !(sp.parentIds || []).some(id => oldSeedIds.includes(id)));
        const have = new Set(state.ideas.map(i => i.id));
        seed.ideas.forEach(i => { if (!have.has(i.id)) state.ideas.push(i); });
        if (!state.sparks.some(sp => sp.id === "seed-spark-1")) state.sparks.push(seed.sparks[0]);
        else state.sparks = state.sparks.map(sp => sp.id === "seed-spark-1" ? seed.sparks[0] : sp);
        state.seedVersion = 2;
      }
    }
  } catch (e) { /* corrupted storage: keep defaults */ }
}
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
}
function getApiKey() {
  try { return localStorage.getItem(API_KEY_STORE) || ""; } catch (e) { return ""; }
}
function setApiKey(k) {
  try {
    if (k) localStorage.setItem(API_KEY_STORE, k);
    else localStorage.removeItem(API_KEY_STORE);
  } catch (e) { /* ignore */ }
}
function aiConfigured() {
  return Boolean(state.settings.base && state.settings.model && getApiKey());
}
const AI_PROVIDERS = {
  deepseek: { base: "https://api.deepseek.com", model: "deepseek-chat", keyUrl: "https://platform.deepseek.com/api_keys" },
  kimi: { base: "https://api.moonshot.cn/v1", model: "moonshot-v1-8k", keyUrl: "https://platform.moonshot.cn/console/api-keys" },
  qwen: { base: "https://dashscope.aliyuncs.com/compatible-mode/v1", model: "qwen-plus", keyUrl: "https://bailian.console.aliyun.com/?apiKey=1" },
  openai: { base: "https://api.openai.com/v1", model: "gpt-4o-mini", keyUrl: "https://platform.openai.com/api-keys" },
  openrouter: { base: "https://openrouter.ai/api/v1", model: "openai/gpt-4o-mini", keyUrl: "https://openrouter.ai/keys" },
  custom: { base: "", model: "", keyUrl: "" }
};
function applyProviderPreset(name) {
  const p = AI_PROVIDERS[name] || AI_PROVIDERS.custom;
  if (name !== "custom") { $("apiBase").value = p.base; $("apiModel").value = p.model; }
  const link = $("getKeyLink");
  link.href = p.keyUrl || "#"; link.hidden = !p.keyUrl;
}

/* ---------- Prompt line: generated fresh per session, frozen, hides while typing (placeholder) ---------- */
function generatePromptLine() {
  if (sessionPrompt[state.lang]) return sessionPrompt[state.lang];
  const pool = [];
  const userIdeas = state.ideas.filter(i => ideaText(i).trim());
  if (userIdeas.length) {
    const pick = userIdeas[Math.floor(Math.random() * userIdeas.length)];
    const snippet = shortText(ideaText(pick).replace(/\s+/g, " "), state.lang === "zh" ? 16 : 42);
    pool.push(t("promptWithIdea1", { s: snippet }));
    pool.push(t("promptWithIdea2", { s: snippet }));
    pool.push(t("promptWithIdea3", { s: snippet }));
  }
  for (let i = 1; i <= 6; i++) pool.push(t("promptGeneric" + i));
  sessionPrompt[state.lang] = pool[Math.floor(Math.random() * pool.length)];
  return sessionPrompt[state.lang];
}

/* ---------- Rendering ---------- */
const $ = id => document.getElementById(id);

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { el.hidden = true; }, 2600);
}

function categoryOptions(includeAuto, includeAll) {
  let html = "";
  if (includeAll) html += `<option value="">${escapeHtml(t("allCategories"))}</option>`;
  if (includeAuto) html += `<option value="auto">${escapeHtml(t("cat_auto"))}</option>`;
  for (const c of CATEGORIES) html += `<option value="${c}">${escapeHtml(t("cat_" + c))}</option>`;
  return html;
}
function statusOptions(includeAll) {
  let html = "";
  if (includeAll) html += `<option value="">${escapeHtml(t("allStatuses"))}</option>`;
  for (const s of STATUSES) html += `<option value="${s}">${escapeHtml(t("status_" + s))}</option>`;
  return html;
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  $("pageTitle").textContent = t(state.tab === "sparks" ? "titleSparks" : "titleIdeas");
  $("openSettings").setAttribute("aria-label", t("settings"));
  $("langZh").classList.toggle("active", state.lang === "zh");
  $("langEn").classList.toggle("active", state.lang === "en");
  $("firstRunText").textContent = t("firstRun");
  $("dismissFirstRun").textContent = t("gotIt");
  $("setupAiBtn").textContent = t("setupAi");
  $("setupAiBtn").hidden = aiConfigured();
  $("trySparkBtn").textContent = t("trySpark");
  $("writeFirstBtn").textContent = t("writeFirst");
  $("firstRun").hidden = Boolean(state.firstRunDismissed) || aiConfigured();
  $("captureLabel").textContent = t("captureLabel");
  $("captureText").placeholder = (state.bgLine && state.bgLine.date === todayKey() && state.bgLine.lang === state.lang && state.bgLine.line) || generatePromptLine();
  $("captureCategoryLabel").textContent = t("category");
  $("captureTagsLabel").textContent = t("tags");
  $("captureTags").placeholder = t("tagsPlaceholder");
  $("captureSave").textContent = t("saveIdea");
  const prevCat = $("captureCategory").value || "auto";
  $("captureCategory").innerHTML = categoryOptions(true, false);
  $("captureCategory").value = prevCat;
  $("resurfaceTitle").textContent = resurfaceIsRandom ? t("randomOne") : t("resurfaceTitle");
  $("randomResurface").textContent = resurfaceIsRandom ? t("backToToday") : t("randomOne");
  $("ideasTitle").textContent = t("ideasTitle");
  $("toggleSelectMode").textContent = selectMode ? t("exitSelectMode") : t("selectMode");
  $("searchInput").placeholder = t("searchPlaceholder");
  $("sparkSearch").placeholder = t("sparkSearchPlaceholder");
  const sf = $("sparkFilter"); const sfv = sf.value;
  sf.innerHTML = `<option value="">${escapeHtml(t("sparkAll"))}</option><option value="lit">${escapeHtml(t("sparkLit"))}</option><option value="out">${escapeHtml(t("sparkOut"))}</option><option value="saved">${escapeHtml(t("sparkSaved"))}</option>`;
  sf.value = sfv;
  const fc = $("filterCategory").value, fs = $("filterStatus").value;
  $("filterCategory").innerHTML = categoryOptions(false, true);
  $("filterCategory").value = fc;
  $("filterStatus").innerHTML = statusOptions(true);
  $("filterStatus").value = fs;
  $("batchCollide").textContent = t("collide");
  $("batchDelete").textContent = t("batchDelete");
  $("batchCancel").textContent = t("cancel");
  $("collideTitle").textContent = t("collideTitle");
  $("pickBtn").textContent = t("pickIdeas");
  $("surpriseBtn").textContent = t("surprise");
  $("aiModeNote").textContent = aiConfigured() ? t("aiModeOn") : t("aiModeOff");
  $("sparkHistoryTitle").textContent = t("sparkHistory");
  $("tabIdeasLabel").textContent = t("tabIdeas");
  $("tabSparksLabel").textContent = t("tabSparks");
  $("settingsTitle").textContent = t("settingsTitle");
  $("aiSettingsTitle").textContent = t("aiSettings");
  $("aiSettingsHelp").textContent = t("aiSettingsHelp");
  $("aiProviderLabel").textContent = t("aiProvider");
  $("getKeyLink").textContent = t("getKey");
  $("aiAdvancedSummary").textContent = t("aiAdvanced");
  $("testAiSettings").textContent = t("testAi");
  $("apiBaseLabel").textContent = t("apiBase");
  $("apiModelLabel").textContent = t("apiModel");
  $("apiKeyLabel").textContent = t("apiKey");
  $("apiKeyWarning").textContent = t("apiKeyWarning");
  $("saveAiSettings").textContent = t("saveAi");
  $("clearApiKey").textContent = t("clearKey");
  $("dataSettingsTitle").textContent = t("dataSettings");
  $("dataSettingsHelp").textContent = t("dataHelp");
  $("exportBtn").textContent = t("exportData");
  $("importLabel").textContent = t("importData");
  $("resetDemoBtn").textContent = t("resetDemo");
  $("clearAllBtn").textContent = t("clearAll");
  $("importWarning").textContent = t("importWarning");
  renderInstallGuide();
  $("helpTitle").textContent = t("helpTitle");
  $("helpBody").innerHTML = [1, 2, 3, 4].map(i => `<p>${escapeHtml(t("help" + i))}</p>`).join("") + `<p>${escapeHtml(t("contactAuthor"))}：<a href="mailto:chaoxuan325@outlook.com">chaoxuan325@outlook.com</a></p>`;
  $("shareAppBtn").textContent = t("shareApp");
  const versionEl = $("appVersion");
  if (versionEl) versionEl.textContent = "灵光 Lingguang " + APP_VERSION;
  $("deepDiveTitle").textContent = t("deepDiveTitle");
  $("deepDiveHint").textContent = t("deepDiveHint");
  $("deepDiveInput").placeholder = t("deepDivePlaceholder");
  $("deepDiveSend").textContent = t("deepDiveSend");
  $("deepDiveSaveNote").textContent = t("deepDiveSaveNote");
  $("deepDiveSaveIdea").textContent = t("deepDiveSaveIdea");
  $("closeDeepDive").setAttribute("aria-label", t("close"));
  $("closeDetail").setAttribute("aria-label", t("close"));
  $("closeSettings").setAttribute("aria-label", t("close"));
}

function isSleeping(idea) {
  return idea.status !== "landed" && idea.status !== "dropped" &&
    Date.now() - (idea.updatedAt || idea.createdAt || 0) > 7 * 24 * 3600 * 1000;
}
function sleepingIdeas() { return state.ideas.filter(isSleeping); }

function ideaMetaHtml(idea) {
  const chips = [`<span class="chip status">${escapeHtml(t("status_" + idea.status))}</span>`,
    `<span class="chip">${escapeHtml(t("cat_" + idea.category))}</span>`];
  for (const tag of ideaTags(idea)) chips.push(`<span class="chip">#${escapeHtml(tag)}</span>`);
  if (idea.isSeed) chips.push(`<span class="chip demo">${escapeHtml(t("demoBadge"))}</span>`);
  if (idea.parents && idea.parents.length) chips.push(`<span class="chip">✺ ${escapeHtml(t("fromSpark"))}</span>`);
  if (isSleeping(idea)) chips.push(`<span class="chip sleeping">💤 ${escapeHtml(t("sleepingBadge"))}</span>`);
  chips.push(`<span class="date">${escapeHtml(formatDate(idea.createdAt))}</span>`);
  return `<div class="meta">${chips.join("")}</div>`;
}

function todayResurfaceId() {
  if (!state.ideas.length) return null;
  const d = new Date();
  const seedNum = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return state.ideas[seedNum % state.ideas.length].id;
}

function renderResurface() {
  const body = $("resurfaceBody");
  if (!state.ideas.length) {
    body.innerHTML = `<p class="empty">${escapeHtml(t("emptyIdeas"))}</p>`;
    return;
  }
  if (!resurfaceId || !state.ideas.some(i => i.id === resurfaceId)) {
    resurfaceId = todayResurfaceId();
    resurfaceIsRandom = false;
  }
  const idea = state.ideas.find(i => i.id === resurfaceId);
  body.innerHTML = `<div class="resurface-card" role="button" tabindex="0" aria-label="${escapeHtml(t("openDetail"))}">
      <p class="idea-text">${escapeHtml(ideaText(idea))}</p>${ideaMetaHtml(idea)}</div>`;
  const card = body.querySelector(".resurface-card");
  card.addEventListener("click", () => openDetail(idea.id));
  card.addEventListener("keydown", e => { if (e.key === "Enter") openDetail(idea.id); });
}

function filteredIdeas() {
  const q = $("searchInput").value.trim().toLowerCase();
  const cat = $("filterCategory").value;
  const status = $("filterStatus").value;
  return state.ideas.filter(idea => {
    if (cat && idea.category !== cat) return false;
    if (status && idea.status !== status) return false;
    if (q) {
      const hay = (ideaText(idea) + " " + ideaTags(idea).join(" ")).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderIdeas() {
  renderResurface();
  const list = $("ideaList");
  const ideas = filteredIdeas();
  $("batchBar").hidden = !selectMode;
  $("batchCount").textContent = t("selectedCount", { n: selectedIdeaIds.size });
  $("batchCollide").disabled = selectedIdeaIds.size < 2 || selectedIdeaIds.size > 5;
  if (!ideas.length) {
    list.innerHTML = `<p class="empty">${escapeHtml(state.ideas.length ? t("emptyFiltered") : t("emptyIdeas"))}</p>`;
    return;
  }
  list.innerHTML = ideas.map(idea => `
    <article class="idea-card${selectedIdeaIds.has(idea.id) ? " selected" : ""}" data-id="${idea.id}">
      <div class="idea-top">
        ${selectMode ? `<input type="checkbox" class="select-check" data-select="${idea.id}" ${selectedIdeaIds.has(idea.id) ? "checked" : ""} aria-label="${escapeHtml(shortText(ideaText(idea), 30))}">` : ""}
        <p class="idea-text">${escapeHtml(ideaText(idea))}</p>
      </div>
      ${ideaMetaHtml(idea)}
      ${selectMode ? "" : `<div class="card-actions">
        <button type="button" class="btn btn-small" data-open="${idea.id}">${escapeHtml(t("openDetail"))}</button>
        <button type="button" class="btn btn-small btn-danger" data-delete="${idea.id}">${escapeHtml(t("delete"))}</button>
      </div>`}
    </article>`).join("");
  list.querySelectorAll("[data-open]").forEach(b =>
    b.addEventListener("click", e => { e.stopPropagation(); openDetail(b.dataset.open); }));
  list.querySelectorAll("[data-delete]").forEach(b =>
    b.addEventListener("click", e => { e.stopPropagation(); deleteIdea(b.dataset.delete); }));
  list.querySelectorAll("[data-select]").forEach(cb =>
    cb.addEventListener("change", () => {
      if (cb.checked) selectedIdeaIds.add(cb.dataset.select);
      else selectedIdeaIds.delete(cb.dataset.select);
      renderIdeas();
    }));
  list.querySelectorAll(".idea-card").forEach(card => {
    let pressTimer = null, longPressed = false, startX = 0, startY = 0;
    card.addEventListener("contextmenu", e => e.preventDefault());
    card.addEventListener("pointerdown", e => {
      if (selectMode || e.target.closest("button,input")) return;
      startX = e.clientX; startY = e.clientY; longPressed = false;
      pressTimer = setTimeout(() => {
        longPressed = true;
        selectMode = true; selectedIdeaIds.add(card.dataset.id);
        if (navigator.vibrate) navigator.vibrate(15);
        renderIdeas();
      }, 500);
    });
    card.addEventListener("pointermove", e => {
      if (pressTimer && (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10)) {
        clearTimeout(pressTimer); pressTimer = null;
      }
    });
    ["pointerup","pointercancel","pointerleave"].forEach(ev =>
      card.addEventListener(ev, () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } }));
    card.addEventListener("click", e => {
      if (longPressed) { longPressed = false; return; }
      if (selectMode) {
        if (e.target.closest("input")) return;
        if (selectedIdeaIds.has(card.dataset.id)) selectedIdeaIds.delete(card.dataset.id);
        else selectedIdeaIds.add(card.dataset.id);
        renderIdeas();
      } else openDetail(card.dataset.id);
    });
  });
}

function deleteIdea(id) {
  if (!confirm(t("confirmDeleteIdea"))) return;
  state.ideas = state.ideas.filter(i => i.id !== id);
  collidePicked.delete(id);
  if (resurfaceId === id) resurfaceId = null;
  saveState(); renderAll(); toast(t("ideaDeleted"));
}

/* ---------- Sparks rendering ---------- */
function ratingsHtml(spark) {
  const r = spark.ratings || {};
  const cell = (labelKey, v) => `<div class="rating-cell">
    <span class="r-label">${escapeHtml(t(labelKey))}</span>
    <span class="r-value">${escapeHtml(t("level_" + (v || "med")))}</span></div>`;
  return `<div class="ratings">${cell("ratingNovelty", r.novelty)}${cell("ratingFeasibility", r.feasibility)}${cell("ratingExcitement", r.excitement)}</div>`;
}

function sparkCardHtml(spark, isResult) {
  const parents = (spark.parentIds || [])
    .map(id => state.ideas.find(i => i.id === id))
    .filter(Boolean)
    .map(i => shortText(ideaText(i), state.lang === "zh" ? 18 : 40));
  const sourceLabel = spark.source === "ai" ? t("aiGenerated") : t("exampleSpark");
  const noSpark = spark.noSpark;
  return `<article class="spark-card" data-spark="${spark.id}">
    <div class="spark-type">✺ ${escapeHtml(noSpark ? t("noSparkTitle") : sparkField(spark, "type"))} · ${escapeHtml(sourceLabel)}</div>
    ${noSpark ? "" : `<p class="spark-question">${escapeHtml(sparkField(spark, "question"))}</p>
    <div class="spark-field"><b>${escapeHtml(t("commonThread"))}</b>${escapeHtml(sparkField(spark, "thread"))}</div>
    <div class="spark-field"><b>${escapeHtml(t("reasoning"))}</b>${escapeHtml(sparkField(spark, "reasoning"))}</div>
    ${ratingsHtml(spark)}`}
    ${noSpark && sparkField(spark, "thread") ? `<div class="spark-field">${escapeHtml(sparkField(spark, "thread"))}</div>` : ""}
    ${parents.length ? `<p class="parents">${escapeHtml(t("fromIdeas"))}：${parents.map(escapeHtml).join(" × ")}</p>` : ""}
    ${incubationHtml(spark)}
    <div class="card-actions">
      ${noSpark ? "" : `<button type="button" class="btn btn-small${spark.feedback === "lit" ? " feedback-on" : ""}" data-light="${spark.id}">🔥 ${escapeHtml(t("lightUp"))}</button>
      <button type="button" class="btn btn-small${spark.feedback === "out" ? " feedback-on" : ""}" data-out="${spark.id}">${escapeHtml(t("letGoOut"))}</button>
      <button type="button" class="btn btn-small" data-save-idea="${spark.id}" ${spark.savedIdeaId ? "disabled" : ""}>${escapeHtml(spark.savedIdeaId ? t("savedAsIdea") : t("saveAsIdea"))}</button>`}
      ${noSpark || spark.incubation ? "" : `<button type="button" class="btn btn-small" data-incubate="${spark.id}">🌱 ${escapeHtml(t("incubate"))}</button>`}
      ${noSpark ? "" : `<button type="button" class="btn btn-small" data-deep-dive="${spark.id}">💬 ${escapeHtml(t("deepDive"))}</button>`}
      <button type="button" class="btn btn-small" data-share-card="${spark.id}">✦ ${escapeHtml(t("shareCard"))}</button>
      <button type="button" class="btn btn-small btn-danger" data-delete-spark="${spark.id}">${escapeHtml(t("delete"))}</button>
    </div>
  </article>`;
}

function incubationHtml(spark) {
  const inc = spark.incubation;
  if (!inc) return "";
  const days = Math.ceil((inc.due - Date.now()) / (24 * 3600 * 1000));
  const status = inc.done ? t("incubationDone") : days > 0 ? t("incubationDueDays", { n: days }) : t("incubationOverdue");
  return `<div class="incubation">
    <div class="spark-field"><b>🌱 ${escapeHtml(t("incubating"))} · ${escapeHtml(t("incubationAction"))}</b>${escapeHtml(inc.action)}</div>
    <div class="incubation-row"><span class="muted small">${escapeHtml(status)}</span>
    ${inc.done ? "" : `<button type="button" class="btn btn-small" data-incubation-done="${spark.id}">${escapeHtml(t("incubationDoneBtn"))}</button>`}</div>
  </div>`;
}

async function incubateSpark(id, btn) {
  const spark = state.sparks.find(s => s.id === id);
  if (!spark || spark.incubation) return;
  let action = sparkField(spark, "question") || sparkField(spark, "thread");
  if (aiConfigured()) {
    if (btn) { btn.disabled = true; btn.textContent = t("aiWorking"); }
    try {
      const prompt = state.lang === "zh"
        ? `为这朵想法火花设计一个 7 天内能完成的最小验证动作：具体、低成本、能证伪。\n火花新问题：「${sparkField(spark, "question")}」\n共同线：「${sparkField(spark, "thread")}」\n只输出 JSON：{"action":"最小验证动作"}`
        : `Design the smallest validation step for this idea spark, doable within 7 days: concrete, cheap, falsifiable.\nNew question: "${sparkField(spark, "question")}"\nCommon thread: "${sparkField(spark, "thread")}"\nOutput ONLY JSON: {"action":"smallest validation step"}`;
      const parsed = await callAi(prompt);
      if (parsed && parsed.action) action = String(parsed.action);
    } catch (e) { /* fall back to the spark question */ }
  }
  spark.incubation = { action, due: Date.now() + 7 * 24 * 3600 * 1000, done: false };
  saveState(); renderAll();
}

function bindSparkActions(root) {
  root.querySelectorAll("[data-light]").forEach(b => b.addEventListener("click", () => setSparkFeedback(b.dataset.light, "lit")));
  root.querySelectorAll("[data-out]").forEach(b => b.addEventListener("click", () => setSparkFeedback(b.dataset.out, "out")));
  root.querySelectorAll("[data-save-idea]").forEach(b => b.addEventListener("click", () => saveSparkAsIdea(b.dataset.saveIdea)));
  root.querySelectorAll("[data-incubate]").forEach(b => b.addEventListener("click", () => incubateSpark(b.dataset.incubate, b)));
  root.querySelectorAll("[data-incubation-done]").forEach(b => b.addEventListener("click", () => {
    const s = state.sparks.find(x => x.id === b.dataset.incubationDone);
    if (s && s.incubation) { s.incubation.done = true; saveState(); renderAll(); }
  }));
  root.querySelectorAll("[data-deep-dive]").forEach(b => b.addEventListener("click", () => openDeepDive(b.dataset.deepDive)));
  root.querySelectorAll("[data-share-card]").forEach(b => b.addEventListener("click", () => shareSparkCard(b.dataset.shareCard)));
  root.querySelectorAll("[data-delete-spark]").forEach(b => b.addEventListener("click", () => deleteSpark(b.dataset.deleteSpark)));
}

function renderSparks() {
  const history = $("sparkList");
  const q = ($("sparkSearch").value || "").trim().toLowerCase();
  const f = $("sparkFilter").value;
  const list = state.sparks.filter(s => {
    if (f === "lit" && s.feedback !== "lit") return false;
    if (f === "out" && s.feedback !== "out") return false;
    if (f === "saved" && !s.savedIdeaId) return false;
    if (!q) return true;
    const parents = (s.parentIds || []).map(id => state.ideas.find(i => i.id === id)).filter(Boolean);
    const hay = [sparkField(s,"type"), sparkField(s,"thread"), sparkField(s,"question"), sparkField(s,"reasoning"),
      ...parents.map(i => ideaText(i) + " " + ideaTags(i).join(" "))].join(" ").toLowerCase();
    return hay.includes(q);
  });
  history.innerHTML = list.length
    ? list.map(s => sparkCardHtml(s, false)).join("")
    : `<p class="empty">${escapeHtml(t(state.sparks.length ? "noSparkMatch" : "emptySparks"))}</p>`;
  bindSparkActions(history);
}


function shareSparkCard(id) {
  const spark = state.sparks.find(s => s.id === id); if (!spark) return;
  const W=1080,H=1350,c=document.createElement("canvas"); c.width=W; c.height=H;
  const x=c.getContext("2d");
  x.fillStyle="#fbfaf7"; x.fillRect(0,0,W,H);
  const circ=(cx,cy,r,col)=>{x.beginPath();x.arc(cx,cy,r,0,7);x.lineWidth=26;x.strokeStyle=col;x.stroke();};
  circ(150,150,64,"#e39a00"); circ(250,212,64,"#6d4fc2");
  x.fillStyle="#e86a17"; x.beginPath();
  const pts=[[200,150],[212,186],[248,198],[212,210],[200,246],[188,210],[152,198],[188,186]];
  pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])); x.closePath(); x.fill();
  x.fillStyle="#1c1a17"; x.font="700 44px sans-serif"; x.fillText(state.lang==="zh"?"灵光 Lingguang":"Lingguang 灵光",360,190);
  const wrap=(text,font,maxW,lh,y0,col)=>{x.font=font;x.fillStyle=col;let line="",y=y0;
    for(const ch of text){ if(x.measureText(line+ch).width>maxW){x.fillText(line,90,y);y+=lh;line=ch;} else line+=ch; }
    if(line){x.fillText(line,90,y);y+=lh;} return y;};
  let y=wrap(sparkField(spark,"question")||sparkField(spark,"type"),"700 62px sans-serif",900,84,420,"#1c1a17");
  y=wrap(sparkField(spark,"thread"),"400 42px sans-serif",900,62,y+50,"#44403a");
  const r=spark.ratings||{};
  x.font="600 40px sans-serif"; x.fillStyle="#6d4fc2";
  x.fillText(`${t("ratingNovelty")} ${t("level_"+(r.novelty||"med"))} · ${t("ratingFeasibility")} ${t("level_"+(r.feasibility||"med"))} · ${t("ratingExcitement")} ${t("level_"+(r.excitement||"med"))}`,90,H-190);
  x.font="400 34px sans-serif"; x.fillStyle="#8a857c";
  x.fillText(state.lang==="zh"?"让想法相遇，碰撞出火花 · sirius325.github.io/lingguang-sparks":"Where ideas meet and spark · sirius325.github.io/lingguang-sparks",90,H-110);
  c.toBlob(async blob=>{
    const file=new File([blob],"lingguang-spark.png",{type:"image/png"});
    if(navigator.canShare && navigator.canShare({files:[file]})){ try{ await navigator.share({files:[file]}); return; }catch(e){} }
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="lingguang-spark.png"; a.click();
  },"image/png");
}
function setSparkFeedback(id, value) {
  const spark = state.sparks.find(s => s.id === id);
  if (!spark) return;
  spark.feedback = spark.feedback === value ? null : value;
  saveState(); renderSparks(); renderCollideResult();
}
function deleteSpark(id) {
  if (!confirm(t("confirmDeleteSpark"))) return;
  state.sparks = state.sparks.filter(s => s.id !== id);
  saveState(); renderSparks(); renderCollideResult(); toast(t("sparkDeleted"));
}
function saveSparkAsIdea(id) {
  const spark = state.sparks.find(s => s.id === id);
  if (!spark || spark.savedIdeaId) return;
  const text = sparkField(spark, "question") + "\n" + sparkField(spark, "thread");
  const idea = {
    id: uid(), text, category: "uncategorized", categoryManual: false,
    tags: [], status: "fresh", isSeed: false, parents: [...(spark.parentIds || [])],
    notes: [], judgement: null, createdAt: Date.now(), updatedAt: Date.now()
  };
  state.ideas.unshift(idea);
  spark.savedIdeaId = idea.id;
  saveState(); renderAll(); toast(t("sparkSavedIdea"));
  return idea;
}

let lastSparkId = null;
function renderCollideResult() {
  const box = $("collideResult");
  const spark = state.sparks.find(s => s.id === lastSparkId);
  box.innerHTML = spark ? sparkCardHtml(spark, true) : "";
  if (spark) bindSparkActions(box);
}



/* ---------- v0.4: taste learning, weekly report, deep dive ---------- */
function sparkDigest(s) {
const parents = (s.parentIds || []).map(id => state.ideas.find(i => i.id === id)).filter(Boolean)
.map(i => shortText(ideaText(i).replace(/\s+/g, " "), 60)).join(" × ");
return `- [${sparkField(s, "type")}] ${sparkField(s, "question")} | ${shortText(sparkField(s, "thread"), 120)}${parents? " (" + parents + ")": ""}`;
}
function renderTaste() {
const box = $("tasteCard");
if (!box) return;
const lit = state.sparks.filter(s => s.feedback === "lit");
const out = state.sparks.filter(s => s.feedback === "out");
const hasFeedback = lit.length + out.length > 0;
let body = "";
if (state.taste && state.taste.summary) {
body = `<p class="taste-summary">${escapeHtml(state.taste.summary)}</p>
<p class="muted small">${escapeHtml(t("tasteCounts", { lit: lit.length, out: out.length}))} · ${escapeHtml(t("tasteUpdated", { date: formatDate(state.taste.at)}))}</p>`;
} else if (!hasFeedback) {
body = `<p class="muted">${escapeHtml(t("tasteEmpty"))}</p>`;
} else if (!aiConfigured()) {
body = `<p class="muted">${escapeHtml(t("tasteNeedKey"))}</p>
<p class="muted small">${escapeHtml(t("tasteCounts", { lit: lit.length, out: out.length}))}</p>`;
} else {
body = `<p class="muted small">${escapeHtml(t("tasteCounts", { lit: lit.length, out: out.length}))}</p>`;
}
const genLabel = state.taste && state.taste.summary? t("tasteRegenerate"): t("tasteGenerate");
box.innerHTML = `<section class="card">
<h2>✦ ${escapeHtml(t("tasteTitle"))}</h2>
${body}
<div class="button-row">
${hasFeedback &&!aiConfigured()
? `<button type="button" id="tasteSetupBtn" class="btn btn-primary btn-small">${escapeHtml(t("setupAi"))}</button>`
: `<button type="button" id="tasteGenBtn" class="btn btn-primary btn-small" ${hasFeedback? "": "disabled"}>${escapeHtml(genLabel)}</button>`}
${state.taste && state.taste.summary? `<button type="button" id="tasteResetBtn" class="btn btn-small">${escapeHtml(t("tasteReset"))}</button>`: ""}
</div>
</section>`;
const setup = $("tasteSetupBtn");
if (setup) setup.addEventListener("click", () => $("openSettings").click());
const gen = $("tasteGenBtn");
if (gen) gen.addEventListener("click", () => generateTaste(gen));
const reset = $("tasteResetBtn");
if (reset) reset.addEventListener("click", () => {
state.taste = null; saveState(); renderTaste(); toast(t("tasteResetDone"));
});
}
async function generateTaste(btn) {
const lit = state.sparks.filter(s => s.feedback === "lit").slice(0, 20);
const out = state.sparks.filter(s => s.feedback === "out").slice(0, 20);
if (!lit.length &&!out.length) return;
if (!aiConfigured()) { toast(t("needKeyForAi")); $("openSettings").click(); return;}
if (btn) { btn.disabled = true; btn.textContent = t("aiWorking");}
try {
const prompt = state.lang === "zh"
? `根据用户点亮（喜欢）和熄灭（不喜欢）的火花，总结他的口味偏好：喜欢什么类型的碰撞、主题和问题风格，不喜欢什么。写成一段 2–4 句、可直接指导下一次碰撞的摘要，不要空话。\n\n点亮的火花：\n${lit.map(sparkDigest).join("\n") || "（无）"}\n\n熄灭的火花：\n${out.map(sparkDigest).join("\n") || "（无）"}\n\n只输出 JSON：{"summary":"口味摘要"}`
: `From the sparks this user lit (liked) and let go out (disliked), summarize their taste: what kinds of collisions, themes, and question styles they like and dislike. Write 2–4 sentences that can directly guide the next collision. No filler.\n\nLit sparks:\n${lit.map(sparkDigest).join("\n") || "(none)"}\n\nOut sparks:\n${out.map(sparkDigest).join("\n") || "(none)"}\n\nOutput ONLY JSON: {"summary":"taste summary"}`;
const parsed = await callAi(prompt);
if (!parsed ||!parsed.summary) throw new Error(t("aiBadJson"));
state.taste = { summary: String(parsed.summary), at: Date.now()};
saveState(); renderTaste();
} catch (e) {
toast(e.message); renderTaste();
}
}

function weekKeyOf(ts) {
const d = new Date(ts || Date.now());
const day = (d.getDay() + 6) % 7; // Monday = 0
d.setHours(0, 0, 0, 0);
d.setDate(d.getDate() - day);
return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function recentWeekItems() {
const since = Date.now() - 7 * 24 * 3600 * 1000;
return {
ideas: state.ideas.filter(i => (i.updatedAt || i.createdAt || 0) >= since),
sparks: state.sparks.filter(s => (s.createdAt || 0) >= since)
};
}
function renderWeekly() {
const box = $("weeklyCard");
if (!box) return;
const wk = weekKeyOf();
const cached = state.weekly && state.weekly.weekKey === wk && state.weekly.text
? state.weekly: null;
const recent = recentWeekItems();
const hasRecent = recent.ideas.length + recent.sparks.length > 0;
let body = "";
if (cached) {
body = `<p class="muted small">${escapeHtml(t("weeklyCached", { date: formatDate(cached.at || Date.now())}))}</p>
<div class="weekly-text">${escapeHtml(cached.text)}</div>`;
} else if (!aiConfigured()) {
body = `<p class="muted">${escapeHtml(t("weeklyLocked"))}</p>`;
} else if (!hasRecent) {
body = `<p class="muted">${escapeHtml(t("weeklyEmpty"))}</p>`;
}
box.innerHTML = `<section class="card">
<h2>🗓 ${escapeHtml(t("weeklyTitle"))}</h2>
${body}
<div class="button-row">
${!aiConfigured()
? `<button type="button" id="weeklySetupBtn" class="btn btn-primary btn-small">${escapeHtml(t("setupAi"))}</button>`
: `<button type="button" id="weeklyGenBtn" class="btn btn-primary btn-small" ${hasRecent? "": "disabled"}>${escapeHtml(cached? t("weeklyRegenerate"): t("weeklyGenerate"))}</button>`}
</div>
</section>`;
const setup = $("weeklySetupBtn");
if (setup) setup.addEventListener("click", () => $("openSettings").click());
const gen = $("weeklyGenBtn");
if (gen) gen.addEventListener("click", () => generateWeekly(gen));
}
async function generateWeekly(btn) {
if (!aiConfigured()) { toast(t("needKeyForAi")); $("openSettings").click(); return;}
const recent = recentWeekItems();
if (!recent.ideas.length &&!recent.sparks.length) { toast(t("weeklyEmpty")); return;}
if (btn) { btn.disabled = true; btn.textContent = t("aiWorking");}
try {
const ideaLines = recent.ideas.slice(0, 30)
.map(i => `- [${t("cat_" + i.category)}/${t("status_" + i.status)}] ${shortText(ideaText(i).replace(/\s+/g, " "), 100)}`).join("\n");
const sparkLines = recent.sparks.slice(0, 20).map(sparkDigest).join("\n");
const prompt = state.lang === "zh"
? `根据用户最近 7 天的灵光和火花，写一份简短的每周火花报告，分三段，每段带小标题：\n这周的想法集中在什么方向\n哪些想法往前走了、撞出了什么\n1–3 条具体建议\n\n最近 7 天的灵光：\n${ideaLines || "（无）"}\n\n最近 7 天的火花：\n${sparkLines || "（无）"}\n\n直接输出报告正文，不要 JSON。`
: `Write a short weekly spark report from the user's last 7 days of ideas and sparks, in three headed sections:\n[This week's themes] where their thinking concentrated\n[Progress] what moved forward and what collided\n[Next week] 1–3 concrete suggestions\n\nIdeas from the last 7 days:\n${ideaLines || "(none)"}\n\nSparks from the last 7 days:\n${sparkLines || "(none)"}\n\nOutput the report text only, no JSON.`;
const text = await callAiText([{ role: "user", content: prompt}]);
state.weekly = { weekKey: weekKeyOf(), text, at: Date.now()};
saveState(); renderWeekly();
} catch (e) {
toast(e.message); renderWeekly();
}
}

function deepDiveContext(spark) {
const parents = (spark.parentIds || []).map(id => state.ideas.find(i => i.id === id)).filter(Boolean);
const lines = parents.map(i => "- " + ideaText(i)).join("\n");
return state.lang === "zh"
? `你正在陪用户深挖一朵想法火花。火花新问题：「${sparkField(spark, "question")}」\n共同线/矛盾：「${sparkField(spark, "thread")}」\n推理链：「${sparkField(spark, "reasoning")}」\n母灵光：\n${lines}\n\n陪他把这朵火花聊透：追问、指出盲点、给反例、落到下一步。回答简洁有锋芒，不要空话套话。`
: `You are helping the user deep-dive one idea spark. New question: "${sparkField(spark, "question")}"\nCommon thread/tension: "${sparkField(spark, "thread")}"\nReasoning: "${sparkField(spark, "reasoning")}"\nParent ideas:\n${lines}\n\nHelp them think it through: probe, surface blind spots, offer counterexamples, land on next steps. Be concise and sharp, no filler.`;
}
function renderDeepDiveMessages() {
const box = $("deepDiveMessages");
box.innerHTML = deepDiveMessages.map(m =>
`<div class="chat-msg ${m.role === "user"? "chat-user": "chat-ai"}">
<span class="chat-who">${escapeHtml(m.role === "user"? t("deepDiveYou"): t("deepDiveAi"))}</span>
<p>${escapeHtml(m.content)}</p>
</div>`).join("");
box.scrollTop = box.scrollHeight;
const hasConclusion = deepDiveMessages.some(m => m.role === "assistant");
$("deepDiveSaveNote").disabled =!hasConclusion;
$("deepDiveSaveIdea").disabled =!hasConclusion;
}
function openDeepDive(id) {
const spark = state.sparks.find(s => s.id === id);
if (!spark) return;
if (!aiConfigured()) { toast(t("needKeyForAi")); $("openSettings").click(); return;}
deepDiveSparkId = id;
deepDiveMessages = [];
$("deepDiveContext").innerHTML =
`<p class="spark-question">${escapeHtml(sparkField(spark, "question"))}</p>
<div class="spark-field"><b>${escapeHtml(t("commonThread"))}</b>${escapeHtml(sparkField(spark, "thread"))}</div>`;
$("deepDiveInput").value = "";
$("deepDiveSend").disabled = true;
renderDeepDiveMessages();
$("deepDiveOverlay").hidden = false;
$("deepDiveInput").focus();
}
async function sendDeepDive() {
const spark = state.sparks.find(s => s.id === deepDiveSparkId);
const input = $("deepDiveInput");
const text = input.value.trim();
if (!spark ||!text || deepDiveBusy) return;
deepDiveMessages.push({ role: "user", content: text});
input.value = "";
deepDiveBusy = true;
$("deepDiveSend").disabled = true;
$("deepDiveSend").textContent = t("aiWorking");
renderDeepDiveMessages();
try {
const reply = await callAiText([
{ role: "system", content: deepDiveContext(spark)},
...deepDiveMessages
]);
deepDiveMessages.push({ role: "assistant", content: reply});
} catch (e) {
toast(e.message);
} finally {
deepDiveBusy = false;
$("deepDiveSend").textContent = t("deepDiveSend");
$("deepDiveSend").disabled =!$("deepDiveInput").value.trim();
renderDeepDiveMessages();
}
}
function saveDeepDiveConclusion(kind) {
const spark = state.sparks.find(s => s.id === deepDiveSparkId);
const last = [...deepDiveMessages].reverse().find(m => m.role === "assistant");
if (!spark ||!last) { toast(t("deepDiveNeedChat")); return;}
if (kind === "note") {
let idea = spark.savedIdeaId? state.ideas.find(i => i.id === spark.savedIdeaId): null;
if (!idea) idea = saveSparkAsIdea(spark.id);
if (!idea) return;
idea.notes = idea.notes || [];
idea.notes.push({ text: last.content, at: Date.now()});
idea.updatedAt = Date.now();
saveState(); renderAll(); toast(t("deepDiveSavedNote"));
} else {
const idea = {
id: uid(), text: last.content, category: "uncategorized", categoryManual: false,
tags: [], status: "fresh", isSeed: false, parents: [...(spark.parentIds || [])],
notes: [{ text: t("deepDiveTitle") + "：" + sparkField(spark, "question"), at: Date.now()}],
judgement: null, createdAt: Date.now(), updatedAt: Date.now()
};
state.ideas.unshift(idea);
if (!spark.savedIdeaId) spark.savedIdeaId = idea.id;
saveState(); renderAll(); toast(t("sparkSavedIdea"));
}
$("deepDiveOverlay").hidden = true;
}

/* ---------- Daily question, relation card, AI background line ---------- */
function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
let dailyLoading = false, bgLoading = false;
function ideasDigest(limit) {
  return state.ideas.slice(0, limit || 20)
    .map(i => "- " + shortText(ideaText(i).replace(/\s+/g, " "), 90)).join("\n");
}
async function ensureDaily(force) {
  if (!aiConfigured() || dailyLoading) return;
  const d = state.daily;
  if (!force && d && d.date === todayKey() && d.lang === state.lang && d.question) return;
  dailyLoading = true; renderDaily();
  try {
    const prompt = state.lang === "zh"
      ? `你是「灵光」的每日一问助手。根据用户下面的想法，提出一个今天值得想的问题：具体、有启发、不要空泛的鸡汤，最好勾连他的一条旧想法或指出一个盲点。一句话。\n\n他的想法：\n${ideasDigest()}\n\n只输出 JSON：{"question":"问题"}`
      : `You are Lingguang's daily-question assistant. Based on the user's ideas below, ask one question worth pondering today: specific and illuminating, no generic platitudes; ideally connect to an old idea or surface a blind spot. One sentence.\n\nTheir ideas:\n${ideasDigest()}\n\nOutput ONLY JSON: {"question":"the question"}`;
    const parsed = await callAi(prompt);
    if (parsed && parsed.question) {
      state.daily = { date: todayKey(), lang: state.lang, question: String(parsed.question), answered: false };
      saveState();
    }
  } catch (e) { /* keep locked/empty state; user can retry via change */ }
  dailyLoading = false; renderDaily();
}
function renderDaily() {
  const box = $("dailyBody"); if (!box) return;
  const change = $("dailyChange");
  $("dailyTitle").textContent = t("dailyTitle");
  change.textContent = t("dailyChange");
  if (!aiConfigured()) {
    change.hidden = true;
    box.innerHTML = `<p class="muted">${escapeHtml(t("dailyLocked"))}</p>
      <button type="button" id="dailySetupBtn" class="btn btn-primary btn-small">${escapeHtml(t("dailySetup"))}</button>`;
    $("dailySetupBtn").addEventListener("click", () => $("openSettings").click());
    return;
  }
  const d = state.daily;
  const valid = d && d.date === todayKey() && d.lang === state.lang && d.question;
  change.hidden = !valid || d.answered;
  if (dailyLoading || !valid) {
    box.innerHTML = `<p class="muted">${escapeHtml(t("dailyLoading"))}</p>`;
    if (!valid) ensureDaily(false);
    return;
  }
  if (d.answered) {
    box.innerHTML = `<p class="daily-q">${escapeHtml(d.question)}</p><p class="muted small">${escapeHtml(t("dailyAnswered"))}</p>`;
    return;
  }
  box.innerHTML = `<p class="daily-q">${escapeHtml(d.question)}</p>
    <textarea id="dailyAnswer" rows="2" placeholder="${escapeHtml(t("dailyAnswerPlaceholder"))}"></textarea>
    <div class="button-row"><button type="button" id="dailySaveBtn" class="btn btn-primary btn-small">${escapeHtml(t("dailySave"))}</button></div>`;
  bindEmpty($("dailyAnswer"), $("dailySaveBtn"));
  $("dailySaveBtn").addEventListener("click", () => {
    const v = $("dailyAnswer").value.trim();
    if (!v) return;
    const idea = {
      id: uid(), text: v, category: "uncategorized", categoryManual: false, tags: [],
      status: "fresh", isSeed: false, parents: [],
      notes: [{ text: t("dailyTitle") + "：" + d.question, at: Date.now() }],
      judgement: null, createdAt: Date.now(), updatedAt: Date.now()
    };
    state.ideas.unshift(idea);
    state.daily.answered = true;
    saveState(); renderAll(); toast(t("ideaSaved"));
    autoJudge(idea);
  });
}
function autoJudge(idea) {
  if (!aiConfigured()) return;
  callAi(judgePrompt(idea)).then(parsed => {
    const judgement = judgementFromParsed(parsed);
    if (!judgement) return;
    pushJudgementHistory(idea);
    idea.judgement = judgement;
    if (!idea.categoryManual && judgement.category) idea.category = judgement.category;
    if (judgement.tags && judgement.tags.length && !idea.tags.length) idea.tags = judgement.tags;
    const rel = parsed.related && state.ideas.some(i => i.id === parsed.related.id)
      ? { newId: idea.id, relatedId: parsed.related.id, reason: String(parsed.related.reason || "") } : null;
    const dup = parsed.duplicateOf && state.ideas.some(i => i.id === parsed.duplicateOf)
      ? { newId: idea.id, relatedId: parsed.duplicateOf, reason: "", duplicate: true } : null;
    if (dup || rel) { state.relation = dup || rel; state.relationSeen = false; }
    saveState(); renderAll();
  }).catch(() => { /* silent: idea already saved */ });
}

function bindEmpty(input, btn) {
  const sync = () => { btn.disabled = !input.value.trim(); };
  input.addEventListener("input", sync); sync();
}
function renderRelation() {
  const dot = $("sparkDot"); if (dot) dot.hidden = !(state.relation && !state.relationSeen);
  const box = $("relationCard"); if (!box) return;
  const r = state.relation;
  const newIdea = r && state.ideas.find(i => i.id === r.newId);
  const oldIdea = r && state.ideas.find(i => i.id === r.relatedId);
  if (!r || !newIdea || !oldIdea) { box.innerHTML = ""; return; }
  const oldShort = shortText(ideaText(oldIdea).replace(/\s+/g, " "), 40);
  const text = r.duplicate
    ? t("duplicateText", { old: oldShort })
    : t("relationText", { old: oldShort, reason: r.reason || "" });
  box.innerHTML = `<section class="card relation">
    <h2>${escapeHtml(t(r.duplicate ? "duplicateTitle" : "relationTitle"))}</h2>
    <p>${escapeHtml(text)}</p>
    <div class="button-row">
      ${r.duplicate ? `<button type="button" id="relationMergeBtn" class="btn btn-primary btn-small">${escapeHtml(t("mergeBtn"))}</button>` : `<button type="button" id="relationCollideBtn" class="btn btn-primary btn-small">${escapeHtml(t("relationCollide"))}</button>`}
      ${r.duplicate ? `<button type="button" id="relationDeleteBtn" class="btn btn-danger btn-small">${escapeHtml(t("delete"))}</button>` : ""}
      <button type="button" id="relationDismissBtn" class="btn btn-small">${escapeHtml(t(r.duplicate ? "keepBtn" : "dismiss"))}</button>
    </div></section>`;
  const cb = $("relationCollideBtn");
  if (cb) cb.addEventListener("click", () => {
    state.relation = null; saveState(); renderRelation();
    switchTab("sparks");
    collidePicked = new Set([newIdea.id, oldIdea.id]); renderSparks();
    doCollide([newIdea, oldIdea]);
  });
  const mb = $("relationMergeBtn");
  if (mb) mb.addEventListener("click", () => {
    oldIdea.notes = oldIdea.notes || [];
    oldIdea.notes.push({ text: ideaText(newIdea), at: Date.now() });
    if (newIdea.notes) oldIdea.notes.push(...newIdea.notes);
    state.ideas = state.ideas.filter(i => i.id !== newIdea.id);
    state.relation = null; saveState(); renderAll(); toast(t("merged"));
  });
  const db = $("relationDeleteBtn");
  if (db) db.addEventListener("click", () => {
    state.ideas = state.ideas.filter(i => i.id !== newIdea.id);
    state.relation = null; saveState(); renderAll(); toast(t("ideaDeleted"));
  });
  $("relationDismissBtn").addEventListener("click", () => {
    state.relation = null; saveState(); renderRelation();
  });
}
async function ensureBgLine() {
  if (!aiConfigured() || bgLoading) return;
  const b = state.bgLine;
  if (b && b.date === todayKey() && b.lang === state.lang && b.line) return;
  bgLoading = true;
  try {
    const prompt = state.lang === "zh"
      ? `为想法记录工具「灵光」的输入框写一句背景提示语：简洁、有启发、不超过 30 字。可以化用用户的一条旧想法、由他的想法联想、或新写一句。不要语录腔，不要提炒股或存在主义。\n\n他的想法：\n${ideasDigest(12)}\n\n只输出 JSON：{"line":"背景句"}`
      : `Write one placeholder line for the capture box of Lingguang, an idea tool: brief, illuminating, under 90 characters. You may echo one of the user's old ideas, riff on them, or write something fresh. No quote-book tone.\n\nTheir ideas:\n${ideasDigest(12)}\n\nOutput ONLY JSON: {"line":"the line"}`;
    const parsed = await callAi(prompt);
    if (parsed && parsed.line) {
      state.bgLine = { date: todayKey(), lang: state.lang, line: String(parsed.line).slice(0, 90) };
      saveState(); applyStaticI18n();
    }
  } catch (e) { /* local prompt line remains */ }
  bgLoading = false;
}

function renderHomeReminders() {
  const box = $("homeReminders");
  if (!box) return;
  const due = state.sparks.filter(s => s.incubation && !s.incubation.done && s.incubation.due <= Date.now());
  const sleeping = sleepingIdeas();
  let html = "";
  if (due.length) html += `<section class="card relation"><h2>🌱 ${escapeHtml(t("incubationReminderTitle"))}</h2>
    <p>${escapeHtml(t("incubationReminderText", { n: due.length }))}</p>
    <div class="button-row"><button type="button" id="goSparksBtn" class="btn btn-primary btn-small">${escapeHtml(t("titleSparks"))}</button></div></section>`;
  if (sleeping.length) html += `<section class="card relation"><h2>💤 ${escapeHtml(t("sleepingTitle"))}</h2>
    <p>${escapeHtml(t("sleepingText", { n: sleeping.length }))}</p>
    ${sleeping.length >= 2 ? `<div class="button-row"><button type="button" id="sleepingCollideBtn" class="btn btn-primary btn-small">${escapeHtml(t("sleepingCollide"))}</button></div>` : ""}</section>`;
  box.innerHTML = html;
  const go = $("goSparksBtn");
  if (go) go.addEventListener("click", () => switchTab("sparks"));
  const sc = $("sleepingCollideBtn");
  if (sc) sc.addEventListener("click", () => {
    const shuffled = [...sleeping].sort(() => Math.random() - 0.5);
    switchTab("sparks");
    doCollide(shuffled.slice(0, 2));
  });
}

function renderAll() {
  applyStaticI18n();
  renderRelation();
  renderHomeReminders();
  renderDaily();
  renderIdeas();
  renderTaste();
  renderWeekly();
  renderSparks();
  renderCollideResult();
  switchTab(state.tab, false);
}

function switchTab(tab, persist = true) {
  state.tab = tab === "sparks" ? "sparks" : "ideas";
  $("viewIdeas").hidden = state.tab !== "ideas";
  $("viewSparks").hidden = state.tab !== "sparks";
  $("tabIdeas").classList.toggle("active", state.tab === "ideas");
  $("tabSparks").classList.toggle("active", state.tab === "sparks");
  $("tabIdeas").setAttribute("aria-pressed", String(state.tab === "ideas"));
  $("tabSparks").setAttribute("aria-pressed", String(state.tab === "sparks"));
  const pt = $("pageTitle"); if (pt) pt.textContent = t(state.tab === "sparks" ? "titleSparks" : "titleIdeas");
  if (state.tab === "sparks" && state.relation && !state.relationSeen) { state.relationSeen = true; const dot = $("sparkDot"); if (dot) dot.hidden = true; }
  if (persist) saveState();
}

/* ---------- AI prompts & calls ---------- */
function langName() { return state.lang === "zh" ? "简体中文" : "English"; }
function collidePrompt(ideas) {
  const list = ideas.map((idea, i) =>
    `${i + 1}. [${t("cat_" + idea.category)}] ${ideaText(idea)}`).join("\n");
  const tasteZh = state.taste && state.taste.summary
    ? `\n用户口味偏好（从他点亮/熄灭的火花总结，碰撞时参考但不要硬凑）：${state.taste.summary}\n` : "";
  const tasteEn = state.taste && state.taste.summary
    ? `\nUser taste profile (summarized from sparks they lit or let go out; take it into account, do not force it): ${state.taste.summary}\n` : "";
  return state.lang === "zh"
    ? `你是「灵光」的火花碰撞助手。下面是几条想法，请让它们真正碰撞，而不是简单总结或找相似点：\n\n${list}\n${tasteZh}\n要求：\n- 找出它们之间的共同线或真实矛盾，写清每条想法贡献了什么（推理链）。\n- 产出一个新问题或新想法方向。\n- 给新颖、可行、兴奋三项评级（low/med/high），克制打分，中等就写中等。\n- 如果这组想法确实撞不出火花，诚实地把 noSpark 设为 true 并在 thread 里说明原因，不要硬凑。\n- 只输出一个 JSON 对象，不要输出任何其他文字，格式：\n{"noSpark":false,"type":"碰撞类型","thread":"共同线或矛盾","reasoning":"推理链","question":"新问题","ratings":{"novelty":"low|med|high","feasibility":"low|med|high","excitement":"low|med|high"}}`
    : `You are the spark-collision assistant of Lingguang. Collide these ideas for real — do not merely summarize or list similarities:\n\n${list}\n${tasteEn}\nRequirements:\n- Find the common thread or a real tension, and show what each idea contributes (reasoning chain).\n- Produce one new question or direction.\n- Rate novelty, feasibility, and excitement (low/med/high). Be restrained: middling means middling.\n- If this combination honestly produces no spark, set noSpark to true and explain why in thread. Do not force a connection.\n- Output ONLY one JSON object, no other text, in this shape:\n{"noSpark":false,"type":"collision type","thread":"common thread or tension","reasoning":"reasoning chain","question":"new question","ratings":{"novelty":"low|med|high","feasibility":"low|med|high","excitement":"low|med|high"}}`;
}
function judgePrompt(idea) {
  const cats = CATEGORIES.join(", ");
  const others = state.ideas.filter(i => i.id !== idea.id).slice(0, 40);
  const otherList = others.map(i => `- id=${i.id} ${shortText(ideaText(i).replace(/\s+/g, " "), 80)}`).join("\n");
  const relZh = others.length ? `\n另外看看它和下面已有想法有没有强关联或几乎重复：先判重复：内容几乎相同或只是换个说法，必须填 duplicateOf 且 related 填 null；related 只给内容不同但能撞出新东西的真正强关联（宁缺毋滥，没有就 null）。\n已有想法：\n${otherList}` : "";
  const relEn = others.length ? `\nAlso check for a strong connection or near-duplicate among these existing ideas: Check duplicates first: if near-identical or just reworded, set duplicateOf and related null; related only for different ideas that could spark something new (when in doubt, null).\nExisting ideas:\n${otherList}` : "";
  return state.lang === "zh"
    ? `你是「灵光」的想法评判助手。请评判这条想法：\n\n「${ideaText(idea)}」\n\n要求：给出价值判断、理由、风险与盲点、下一步最小行动，并从这些分类中选一个最合适的 category：${cats}（product=产品工具, life=生活, learning=学习成长, work=工作事业, creative=创作, uncategorized=待分类），再给 1–3 个简短标签。${relZh}\n只输出一个 JSON 对象，不要输出任何其他文字，格式：\n{"category":"life","tags":["标签1"],"value":"价值判断","reasons":"理由","risks":"风险与盲点","next":"下一步最小行动","related":{"id":"已有想法id","reason":"关联理由"}或null,"duplicateOf":"已有想法id"或null}`
    : `You are the idea-judgement assistant of Lingguang. Judge this idea:\n\n"${ideaText(idea)}"\n\nGive a value judgement, reasons, risks and blind spots, and the smallest next step. Pick the best category from: ${cats}, and suggest 1-3 short tags.${relEn}\nOutput ONLY one JSON object, no other text, in this shape:\n{"category":"life","tags":["tag1"],"value":"value judgement","reasons":"reasons","risks":"risks and blind spots","next":"smallest next step","related":{"id":"existing idea id","reason":"why connected"} or null,"duplicateOf":"existing idea id" or null}`;
}
function normalizeLevel(v) {
  const s = String(v == null ? "" : v).trim().toLowerCase();
  if (["low", "低"].includes(s) || s === "1") return "low";
  if (["high", "高"].includes(s) || s === "3") return "high";
  return "med";
}
function sparkFromParsed(parsed, parentIds, source) {
  if (!parsed || typeof parsed !== "object") return null;
  const r = parsed.ratings || {};
  return {
    id: uid(), parentIds,
    thread: String(parsed.thread || ""),
    reasoning: String(parsed.reasoning || ""),
    question: String(parsed.question || ""),
    noSpark: Boolean(parsed.noSpark),
    ratings: {
      novelty: normalizeLevel(r.novelty),
      feasibility: normalizeLevel(r.feasibility),
      excitement: normalizeLevel(r.excitement)
    },
    feedback: null, source, savedIdeaId: null, createdAt: Date.now()
  };
}
function judgementFromParsed(parsed) {
  if (!parsed || typeof parsed !== "object") return null;
  return {
    category: CATEGORIES.includes(parsed.category) ? parsed.category : null,
    tags: Array.isArray(parsed.tags) ? parsed.tags.map(String).slice(0, 3) : [],
    value: String(parsed.value || ""), reasons: String(parsed.reasons || ""),
    risks: String(parsed.risks || ""), next: String(parsed.next || "")
  };
}

function extractJson(text) {
  if (!text) return null;
  const start = text.indexOf("{"), end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try { return JSON.parse(text.slice(start, end + 1)); } catch (e) { return null; }
}
async function callAiRaw(messages) {
  const base = state.settings.base.replace(/\/+$/, "");
  let res;
  try {
    res = await fetch(base + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + getApiKey()
      },
      body: JSON.stringify({
        model: state.settings.model,
        messages,
        temperature: 0.8
      })
    });
  } catch (e) {
    throw new Error(t("aiErrorNetwork"));
  }
  if (res.status === 401 || res.status === 403) throw new Error(t("aiErrorAuth"));
  if (!res.ok) {
    let detail = "HTTP " + res.status;
    try { const j = await res.json(); detail = (j.error && j.error.message) || detail; } catch (e) { /* keep */ }
    throw new Error(t("aiErrorGeneric", { msg: detail }));
  }
  const data = await res.json();
  return data && data.choices && data.choices[0] && data.choices[0].message
    ? String(data.choices[0].message.content || "") : "";
}
async function callAi(prompt) {
  const content = await callAiRaw([
    { role: "system", content: "Respond in " + langName() + ". Output only the requested JSON." },
    { role: "user", content: prompt }
  ]);
  const parsed = extractJson(content);
  if (!parsed) throw new Error(t("aiBadJson"));
  return parsed;
}
async function callAiText(messages) {
  const msgs = [...messages];
  if (msgs.length && msgs[0].role === "system") {
    msgs[0] = { role: "system", content: "Respond in " + langName() + ". " + msgs[0].content };
  } else {
    msgs.unshift({ role: "system", content: "Respond in " + langName() + "." });
  }
  const content = await callAiRaw(msgs);
  if (!content.trim()) throw new Error(t("aiBadJson"));
  return content.trim();
}

function pickedIdeas() {
  return state.ideas.filter(i => collidePicked.has(i.id));
}

async function doCollide(ideas) {
  if (ideas.length < 2 || ideas.length > 5) { toast(t("pickRange")); return; }
  const btn = $("surpriseBtn");
  if (aiConfigured()) {
    btn.disabled = true; btn.textContent = t("aiWorking");
    try {
      const parsed = await callAi(collidePrompt(ideas));
      const spark = sparkFromParsed(parsed, ideas.map(i => i.id), "ai");
      if (!spark) throw new Error(t("aiBadJson"));
      state.sparks.unshift(spark); lastSparkId = spark.id;
    } catch (e) {
      toast(e.message);
    } finally {
      btn.disabled = false; btn.textContent = t("surprise");
    }
  } else {
    toast(t("needKeyForAi"));
    $("openSettings").click();
    return;
  }
  saveState(); renderSparks(); renderCollideResult();
}

/* ---------- Detail view ---------- */
function openDetail(id) {
  const idea = state.ideas.find(i => i.id === id);
  if (!idea) return;
  detailIdeaId = id;
  $("detailTitle").textContent = t("detailTitle");
  const parents = (idea.parents || []).map(pid => state.ideas.find(i => i.id === pid)).filter(Boolean);
  const children = state.ideas.filter(i => (i.parents || []).includes(idea.id));
  const j = idea.judgement;
  $("detailBody").innerHTML = `
    <label class="field-label" for="detailText">${escapeHtml(t("ideaText"))}</label>
    <textarea id="detailText" rows="4">${escapeHtml(ideaText(idea))}</textarea>
    <div class="detail-grid">
      <div><label class="field-label" for="detailCategory">${escapeHtml(t("category"))}</label>
      <select id="detailCategory">${categoryOptions(false, false)}</select></div>
      <div><label class="field-label" for="detailStatus">${escapeHtml(t("status"))}</label>
      <select id="detailStatus">${statusOptions(false)}</select></div>
    </div>
    <label class="field-label" for="detailTags">${escapeHtml(t("tags"))}</label>
    <input id="detailTags" type="text" value="${escapeHtml(ideaTags(idea).join(", "))}">
    ${(parents.length || children.length) ? `<h3>${escapeHtml(t("lineage"))}</h3>
      <div class="lineage-tree">
      ${parents.length ? `<p class="muted small">${escapeHtml(t("lineageParents"))}</p>
        ${parents.map(p => `<button type="button" class="lineage-node" data-lineage="${p.id}">↖ ${escapeHtml(shortText(ideaText(p), 60))}</button>`).join("")}` : ""}
      <p class="lineage-self">✦ ${escapeHtml(t("lineageSelf"))}：${escapeHtml(shortText(ideaText(idea), 60))}</p>
      ${children.length ? `<p class="muted small">${escapeHtml(t("lineageChildren"))}</p>
        ${children.map(c => `<button type="button" class="lineage-node child" data-lineage="${c.id}">↘ ${escapeHtml(shortText(ideaText(c), 60))}</button>`).join("")}` : ""}
      </div>` : ""}
    ${j ? `<div class="judgement"><h3 style="margin-top:0">${escapeHtml(t("judgement"))}</h3>
      ${j.value ? `<p><b>${escapeHtml(t("judgeValue"))}：</b>${escapeHtml(j.value)}</p>` : ""}
      ${j.reasons ? `<p><b>${escapeHtml(t("judgeReasons"))}：</b>${escapeHtml(j.reasons)}</p>` : ""}
      ${j.risks ? `<p><b>${escapeHtml(t("judgeRisks"))}：</b>${escapeHtml(j.risks)}</p>` : ""}
      ${j.next ? `<p><b>${escapeHtml(t("judgeNext"))}：</b>${escapeHtml(j.next)}</p>` : ""}
    </div>` : ""}
    ${(idea.judgementHistory && idea.judgementHistory.length) ? `<details class="judgement-history">
      <summary>${escapeHtml(t("judgementHistory", { n: idea.judgementHistory.length }))}</summary>
      ${[...idea.judgementHistory].reverse().map(h => `<div class="note-item">
        ${h.value ? `<p><b>${escapeHtml(t("judgeValue"))}：</b>${escapeHtml(h.value)}</p>` : ""}
        ${h.next ? `<p><b>${escapeHtml(t("judgeNext"))}：</b>${escapeHtml(h.next)}</p>` : ""}
        <div class="date">${escapeHtml(formatDate(h.at))}</div></div>`).join("")}
    </details>` : ""}
    <div class="button-row wrap">
      <button type="button" id="detailAiJudge" class="btn btn-small">${escapeHtml(t("aiJudge"))}</button>
    </div>
    <div class="notes">
      <h3>${escapeHtml(t("notes"))}</h3>
      <div id="detailNotes">${(idea.notes || []).map(n =>
        `<div class="note-item">${escapeHtml(n.text)}<div class="date">${escapeHtml(formatDate(n.at))}</div></div>`).join("")}</div>
      <div class="capture-row">
        <input id="detailNoteInput" type="text" placeholder="${escapeHtml(t("addNotePlaceholder"))}" style="flex:1">
        <button type="button" id="detailAddNote" class="btn btn-small">${escapeHtml(t("addNote"))}</button>
      </div>
    </div>
    <div class="button-row">
      <button type="button" id="detailSave" class="btn btn-primary btn-small">${escapeHtml(t("saveChanges"))}</button>
      <button type="button" id="detailDelete" class="btn btn-danger btn-small">${escapeHtml(t("delete"))}</button>
    </div>`;
  $("detailCategory").value = idea.category;
  $("detailStatus").value = idea.status;
  $("detailOverlay").hidden = false;
  $("detailBody").querySelectorAll("[data-lineage]").forEach(b =>
    b.addEventListener("click", () => openDetail(b.dataset.lineage)));

  bindEmpty($("detailText"), $("detailSave"));
  bindEmpty($("detailNoteInput"), $("detailAddNote"));
  $("detailSave").addEventListener("click", () => {
    const text = $("detailText").value.trim();
    if (text) {
      idea.text = text;
      if (idea.isSeed) { idea.isSeed = false; delete idea.textZh; delete idea.textEn; }
    }
    const cat = $("detailCategory").value;
    if (cat !== idea.category) { idea.category = cat; idea.categoryManual = true; }
    idea.status = $("detailStatus").value;
    idea.tags = $("detailTags").value.split(/[,，]/).map(s => s.trim()).filter(Boolean).slice(0, 6);
    if (idea.isSeed) { /* tags now user-owned */ }
    idea.updatedAt = Date.now();
    saveState(); renderAll(); toast(t("changesSaved"));
  });
  $("detailDelete").addEventListener("click", () => {
    $("detailOverlay").hidden = true;
    deleteIdea(idea.id);
  });
  $("detailAddNote").addEventListener("click", () => {
    const v = $("detailNoteInput").value.trim();
    if (!v) return;
    idea.notes = idea.notes || [];
    idea.notes.push({ text: v, at: Date.now() });
    idea.updatedAt = Date.now();
    saveState(); openDetail(idea.id);
  });
  $("detailAiJudge").addEventListener("click", async ev => {
    if (!aiConfigured()) { toast(t("needKeyForAi")); $("detailOverlay").hidden = true; $("openSettings").click(); return; }
    const btn = ev.currentTarget;
    btn.disabled = true; btn.textContent = t("aiWorking");
    try {
      const parsed = await callAi(judgePrompt(idea));
      const judgement = judgementFromParsed(parsed);
      if (!judgement) throw new Error(t("aiBadJson"));
      applyJudgement(idea, judgement);
    } catch (e) {
      toast(e.message);
      btn.disabled = false; btn.textContent = t("aiJudge");
    }
  });
}

function pushJudgementHistory(idea) {
  if (idea.judgement) {
    idea.judgementHistory = idea.judgementHistory || [];
    idea.judgementHistory.push({ ...idea.judgement, at: Date.now() });
  }
}

function applyJudgement(idea, judgement) {
  pushJudgementHistory(idea);
  idea.judgement = judgement;
  if (!idea.categoryManual && judgement.category) idea.category = judgement.category;
  if (judgement.tags && judgement.tags.length && !(idea.tags && idea.tags.length)) {
    idea.tags = judgement.tags;
  }
  idea.updatedAt = Date.now();
  saveState(); renderAll(); openDetail(idea.id);
}

/* ---------- Data export / import ---------- */
function exportData() {
  const payload = {
    app: "lingguang", version: 1, exportedAt: new Date().toISOString(),
    lang: state.lang, ideas: state.ideas, sparks: state.sparks,
    taste: state.taste || null, weekly: state.weekly || null
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "lingguang-export.json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || !Array.isArray(parsed.ideas) || !Array.isArray(parsed.sparks)) {
        throw new Error("bad shape");
      }
      if (!confirm(t("confirmImport"))) return;
      state.ideas = parsed.ideas;
      state.sparks = parsed.sparks;
      state.taste = parsed.taste || null;
      state.weekly = parsed.weekly || null;
      collidePicked.clear(); selectedIdeaIds.clear(); resurfaceId = null; lastSparkId = null;
      saveState(); renderAll(); toast(t("importedOk"));
    } catch (e) {
      toast(t("importFailed"));
    }
  };
  reader.readAsText(file);
}

/* ---------- Init & events ---------- */
function setLang(lang) {
  state.lang = lang === "en" ? "en" : "zh";
  saveState();
  renderAll();
  if (detailIdeaId && !$("detailOverlay").hidden) openDetail(detailIdeaId);
}

function init() {
  loadState();
  renderAll();
  ensureBgLine();
  $("dailyChange").addEventListener("click", () => ensureDaily(true));

  $("langZh").addEventListener("click", () => setLang("zh"));
  $("langEn").addEventListener("click", () => setLang("en"));
  $("tabIdeas").addEventListener("click", () => switchTab("ideas"));
  $("tabSparks").addEventListener("click", () => switchTab("sparks"));
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    renderInstallGuide();
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    renderInstallGuide();
    toast(t("installDone"));
  });
  $("installBtn").addEventListener("click", promptInstall);
  $("installBtnSettings").addEventListener("click", promptInstall);
  $("setupAiBtn").addEventListener("click", () => { $("openSettings").click(); });
  $("trySparkBtn").addEventListener("click", () => {
    switchTab("sparks");
    if (aiConfigured()) {
      const shuffled = [...state.ideas].sort(() => Math.random() - 0.5);
      doCollide(shuffled.slice(0, Math.min(3, shuffled.length)));
    } else {
      const example = state.sparks[0];
      if (example) { lastSparkId = example.id; renderCollideResult(); }
      toast(t("needKeyForAi"));
    }
  });
  $("writeFirstBtn").addEventListener("click", () => {
    switchTab("ideas");
    $("captureText").focus();
    $("captureText").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("dismissFirstRun").addEventListener("click", () => {
    state.firstRunDismissed = true; saveState(); applyStaticI18n();
  });

  bindEmpty($("captureText"), $("captureSave"));
  bindEmpty($("apiKey"), $("testAiSettings"));
  $("captureForm").addEventListener("submit", e => {
    e.preventDefault();
    const text = $("captureText").value.trim();
    if (!text) return;
    const catChoice = $("captureCategory").value;
    const tags = $("captureTags").value.split(/[,，]/).map(s => s.trim()).filter(Boolean).slice(0, 6);
    const idea = {
      id: uid(), text,
      category: catChoice === "auto" ? "uncategorized" : catChoice,
      categoryManual: catChoice !== "auto",
      tags, status: "fresh", isSeed: false, parents: [], notes: [], judgement: null,
      createdAt: Date.now(), updatedAt: Date.now()
    };
    state.ideas.unshift(idea);
    $("captureText").value = "";
    $("captureTags").value = "";
    $("captureCategory").value = "auto"; $("captureSave").disabled = true;
    saveState(); renderAll(); toast(t("ideaSaved"));
    if (aiConfigured()) {
      callAi(judgePrompt(idea)).then(parsed => {
        const judgement = judgementFromParsed(parsed);
        if (!judgement) throw new Error(t("aiBadJson"));
        pushJudgementHistory(idea);
        idea.judgement = judgement;
        if (!idea.categoryManual && judgement.category) idea.category = judgement.category;
        if (judgement.tags && judgement.tags.length && !idea.tags.length) idea.tags = judgement.tags;
        const rel = parsed.related && state.ideas.some(i => i.id === parsed.related.id)
          ? { newId: idea.id, relatedId: parsed.related.id, reason: String(parsed.related.reason || "") } : null;
        const dup = parsed.duplicateOf && state.ideas.some(i => i.id === parsed.duplicateOf)
          ? { newId: idea.id, relatedId: parsed.duplicateOf, reason: "", duplicate: true } : null;
        state.relation = dup || rel; if (dup || rel) state.relationSeen = false;
        saveState(); renderAll(); toast(t("aiAutoJudged"));
      }).catch(() => toast(t("aiAutoFailed")));
    }
  });

  $("randomResurface").addEventListener("click", () => {
    if (!state.ideas.length) return;
    if (resurfaceIsRandom) {
      resurfaceId = todayResurfaceId();
      resurfaceIsRandom = false;
    } else {
      let next = resurfaceId;
      if (state.ideas.length > 1) {
        while (next === resurfaceId) {
          next = state.ideas[Math.floor(Math.random() * state.ideas.length)].id;
        }
      }
      resurfaceId = next;
      resurfaceIsRandom = true;
    }
    applyStaticI18n(); renderResurface();
  });

  const onFilterChange = () => { selectedIdeaIds.clear(); renderIdeas(); };
  $("searchInput").addEventListener("input", onFilterChange);
  $("filterCategory").addEventListener("change", onFilterChange);
  $("filterStatus").addEventListener("change", onFilterChange);

  $("toggleSelectMode").addEventListener("click", () => {
    selectMode = !selectMode;
    if (!selectMode) selectedIdeaIds.clear();
    applyStaticI18n(); renderIdeas();
  });
  $("batchCancel").addEventListener("click", () => {
    selectMode = false; selectedIdeaIds.clear();
    applyStaticI18n(); renderIdeas();
  });
  $("batchDelete").addEventListener("click", () => {
    if (!selectedIdeaIds.size) return;
    if (!confirm(t("confirmBatchDelete", { n: selectedIdeaIds.size }))) return;
    const n = selectedIdeaIds.size;
    state.ideas = state.ideas.filter(i => !selectedIdeaIds.has(i.id));
    selectedIdeaIds.forEach(id => collidePicked.delete(id));
    selectedIdeaIds.clear(); selectMode = false; resurfaceId = null;
    saveState(); renderAll(); toast(t("batchDeleted", { n }));
  });

  $("batchCollide").addEventListener("click", () => {
    const picked = state.ideas.filter(i => selectedIdeaIds.has(i.id));
    if (picked.length < 2) { toast(t("needTwoIdeas")); return; }
    if (picked.length > 5) { toast(t("maxPick")); return; }
    collidePicked = new Set(picked.map(i => i.id));
    selectMode = false; selectedIdeaIds.clear();
    switchTab("sparks"); renderAll();
    doCollide(picked);
  });
  $("sparkSearch").addEventListener("input", renderSparks);
  $("sparkFilter").addEventListener("change", renderSparks);
  $("pickBtn").addEventListener("click", () => { selectMode = true; selectedIdeaIds.clear(); switchTab("ideas"); renderAll(); document.querySelector(".filters").scrollIntoView({behavior:"instant",block:"start"}); window.scrollBy(0,-120); });
  $("surpriseBtn").addEventListener("click", () => {
    if (state.ideas.length < 2) { toast(t("needTwoIdeas")); return; }
    const shuffled = [...state.ideas].sort(() => Math.random() - 0.5);
    const count = Math.min(state.ideas.length, Math.random() < 0.5 ? 2 : 3);
    const picked = shuffled.slice(0, count);
    collidePicked = new Set(picked.map(i => i.id));
    renderSparks();
    doCollide(picked);
  });

  bindEmpty($("deepDiveInput"), $("deepDiveSend"));
  $("deepDiveSend").addEventListener("click", sendDeepDive);
  $("deepDiveInput").addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendDeepDive(); }
  });
  $("deepDiveSaveNote").addEventListener("click", () => saveDeepDiveConclusion("note"));
  $("deepDiveSaveIdea").addEventListener("click", () => saveDeepDiveConclusion("idea"));
  $("closeDeepDive").addEventListener("click", () => { $("deepDiveOverlay").hidden = true; });
  $("deepDiveOverlay").addEventListener("click", e => {
    if (e.target === $("deepDiveOverlay")) $("deepDiveOverlay").hidden = true;
  });
  $("closeDetail").addEventListener("click", () => { $("detailOverlay").hidden = true; detailIdeaId = null; });
  $("detailOverlay").addEventListener("click", e => {
    if (e.target === $("detailOverlay")) { $("detailOverlay").hidden = true; detailIdeaId = null; }
  });

  $("openSettings").addEventListener("click", () => {
    const provider = (state.settings && state.settings.provider) || "deepseek";
    $("aiProvider").value = AI_PROVIDERS[provider] ? provider : "custom";
    $("apiBase").value = state.settings.base || "";
    $("apiModel").value = state.settings.model || "";
    if (!$("apiBase").value && provider !== "custom") applyProviderPreset(provider);
    else { const link = $("getKeyLink"); const pr = AI_PROVIDERS[provider]; link.href = (pr && pr.keyUrl) || "#"; link.hidden = !(pr && pr.keyUrl); }
    $("apiKey").value = getApiKey();
    $("aiTestResult").textContent = "";
    $("settingsOverlay").hidden = false;
  });
  $("aiProvider").addEventListener("change", e => applyProviderPreset(e.target.value));
  $("closeSettings").addEventListener("click", () => { $("settingsOverlay").hidden = true; });
  $("settingsOverlay").addEventListener("click", e => {
    if (e.target === $("settingsOverlay")) $("settingsOverlay").hidden = true;
  });
  function persistAiSettings() {
    state.settings.provider = $("aiProvider").value;
    state.settings.base = $("apiBase").value.trim();
    state.settings.model = $("apiModel").value.trim();
    setApiKey($("apiKey").value.trim());
    saveState(); applyStaticI18n();
  }
  $("saveAiSettings").addEventListener("click", () => { persistAiSettings(); renderAll(); ensureBgLine(); toast(t("aiSaved")); });
  $("testAiSettings").addEventListener("click", async () => {
    persistAiSettings();
    const out = $("aiTestResult"); out.textContent = t("aiTesting");
    try {
      await callAi('Reply with exactly this JSON: {"ok":true}');
      out.textContent = t("aiTestOk"); toast(t("aiTestOk"));
    } catch (e) {
      out.textContent = t("aiTestFail", { msg: e.message });
    }
  });
  $("clearApiKey").addEventListener("click", () => {
    setApiKey(""); $("apiKey").value = "";
    applyStaticI18n(); toast(t("keyCleared"));
  });
  $("exportBtn").addEventListener("click", exportData);
  $("importFile").addEventListener("change", e => {
    if (e.target.files && e.target.files[0]) importData(e.target.files[0]);
    e.target.value = "";
  });
  $("resetDemoBtn").addEventListener("click", () => {
    if (!confirm(t("confirmReset"))) return;
    const seed = seedData();
    state.ideas = seed.ideas; state.sparks = seed.sparks;
    state.taste = null; state.weekly = null;
    collidePicked.clear(); selectedIdeaIds.clear(); resurfaceId = null; lastSparkId = null;
    saveState(); renderAll(); toast(t("resetOk"));
  });
  $("clearAllBtn").addEventListener("click", () => {
    if (!confirm(t("confirmClear"))) return;
    state.ideas = []; state.sparks = [];
    state.taste = null; state.weekly = null;
    collidePicked.clear(); selectedIdeaIds.clear(); resurfaceId = null; lastSparkId = null;
    saveState(); renderAll(); toast(t("clearedOk"));
  });

const shareBtn = $("shareAppBtn");
  if (shareBtn) shareBtn.addEventListener("click", async () => {
    const url = location.href.split("#")[0];
    const data = { title: "灵光 Lingguang", text: t("shareText"), url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      throw new Error("no-share");
    } catch (e) {
      if (e && e.name === "AbortError") return;
      try { await navigator.clipboard.writeText(data.text + " " + url); toast(t("linkCopied")); }
      catch (_) { prompt(t("shareApp"), url); }
    }
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    // Check for a new version on every open, bypassing the HTTP cache for
    // sw.js itself, so a fix never sits invisible behind a stale copy.
    // When the new worker takes over, reload once — unless the user is
    // mid-sentence, in which case just tell them and let them refresh.
    const hadController = !!navigator.serviceWorker.controller;
    let reloadingForUpdate = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloadingForUpdate) return;
      const draft = ($("captureText") && $("captureText").value.trim()) ||
        ($("captureTags") && $("captureTags").value.trim());
      if (draft) { toast(t("updateReady")); return; }
      reloadingForUpdate = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
      .then(reg => reg.update())
      .catch(() => { /* PWA is optional */ });
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}
if (typeof module !== "undefined" && module.exports) {

  module.exports = { I18N, seedData, extractJson, CATEGORIES, STATUSES };
}
