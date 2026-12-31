# Vibe Coding 词典

> 中英对照的 AI 编程术语手册与生态索引 · 在线访问：<https://vibe.sentxi.com>

一个**零构建的纯静态站点**：收录 220 个 Vibe Coding 词条、10 条场景速查句式、24 个精选 Agent Skills、25 个 MCP 服务器，以及每天自动更新的 GitHub Topics 与 Trending 热榜。

![Terms](https://img.shields.io/badge/terms-220-1a56db) ![Categories](https://img.shields.io/badge/categories-9-1a56db) ![Skills](https://img.shields.io/badge/skills-24-0a7a5a) ![MCP](https://img.shields.io/badge/mcp-25-0a7a5a) ![License](https://img.shields.io/badge/license-MIT-55667d)

## 特性

- **六个视图**：词典 / 速查 / Skills / MCP / Topics / 热榜；桌面端左侧索引栏，移动端顶部横向导航，每个视图有独立 Hash 链接（如 `#/mcp`、`#/trending`）。
- **好用的检索**：多关键词 AND 匹配、30 组别名映射、英文编辑距离容错、防抖搜索建议、↑↓/Enter/Esc 键盘操作、命中高亮、零结果相近词推荐；支持 `/` 聚焦与 `?q=` 带词检索。
- **每日自动更新**：GitHub Actions 每天北京时间 04:00 抓取 8 个 Topics（近 7 天活跃、按星标取前 6）与 Trending 今日 / 本周 / 本月三榜，自动重建 SEO 文件并提交回仓库；服务器端每 30 分钟轮询同步，兜底 Actions 定时延迟。
- **简介中文化**：Topics 与热榜的仓库英文描述自动译为中文并按 `repo + 描述指纹` 缓存，页面默认中文、悬停可看英文原文，也可一键切回英文；译错可手动校对缓存。
- **亮 / 暗主题**：CSS 变量驱动，跟随系统并可手动切换；亮暗两套配色均满足 WCAG AA 对比度（实测最低 4.71:1 / 6.12:1）。
- **可读性细节**：舒适 / 紧凑行距切换、词条索引行布局、`prefers-reduced-motion`、`:focus-visible` 焦点环、skip-link、打印 / 导出 PDF 样式。
- **对搜索引擎与大模型友好**：JSON-LD（`DefinedTermSet` + 5 个 `ItemList`）、`robots.txt`、`sitemap.xml`、`llms.txt`、`llms-full.txt`、OG / Twitter 卡片与站点图标。

## 快速开始

无需安装依赖与构建，任意静态服务器即可预览：

```bash
python -m http.server 8899
# 打开 http://127.0.0.1:8899/index.html
```

## 目录结构

```
├─ index.html                 # 页面骨架 + 内联 JSON-LD（由 build-seo.js 注入）
├─ assets/
│  ├─ style.css               # 设计令牌、亮暗主题、响应式与打印样式
│  └─ app.js                  # 搜索、路由、视图渲染、主题与语言切换
├─ data/
│  ├─ terms.js                # 220 个词条（window.__TERMS）
│  ├─ skills.js               # 精选 Agent Skills（window.__SKILLS）
│  ├─ mcp.js                  # MCP 服务器目录（window.__MCP）
│  ├─ topics.js               # GitHub Topics 每日榜单（window.__TOPICS）
│  ├─ trending.js             # GitHub Trending 每日榜单（window.__TRENDING）
│  └─ desc-zh-cache.json      # 仓库简介中文译文缓存
├─ scripts/
│  ├─ fetch-topics.js         # 抓取 Topics（GitHub Search API）
│  ├─ fetch-trending.js       # 抓取 Trending（解析公开页面）
│  ├─ translate-desc.js       # 英文简介 → 中文（缓存 + Google/MyMemory 降级）
│  ├─ build-seo.js            # 重建 JSON-LD / robots / sitemap / llms*.txt
│  ├─ check-layout.js         # 结构、样式与脚本完整性校验
│  └─ check-update.js         # 内容与数据完整性校验
├─ server/
│  ├─ sync-topics.sh          # 服务器端定时同步两个榜单数据
│  └─ Topics每日更新部署说明.md  # 每日更新链路部署与排障
├─ .github/workflows/topics-daily.yml
├─ add-entry.html             # 本地加词工具（生成 terms.js，不上传服务器）
├─ llms.txt / llms-full.txt / robots.txt / sitemap.xml
└─ favicon.* / apple-touch-icon.png / og-cover.png
```

## 数据维护

| 操作 | 命令 |
|---|---|
| 重建 SEO 与结构化数据 | `node scripts/build-seo.js` |
| 抓取最新 Topics | `node scripts/fetch-topics.js`（本地建议设 `GITHUB_TOKEN` 提高限额） |
| 抓取最新 Trending | `node scripts/fetch-trending.js` |
| 回填缺失的中文描述 | `node -e 'require("./scripts/translate-desc").backfillDataFiles()'` |
| 结构与内容校验 | `node scripts/check-layout.js`、`node scripts/check-update.js` |
| 发版前刷新资源版本号 | `node scripts/bump-asset-version.js`（避开 12 小时静态缓存） |

- **新增词条**：打开 `add-entry.html` 填表生成 `data/terms.js` 并覆盖，或直接编辑 `data/terms.js`（`window.__TERMS = { cats, terms }`）。
- **校对某条译文**：编辑 `data/desc-zh-cache.json` 中对应仓库的 `zh`，并把 `src` 改为 `manual`，后续抓取不会覆盖。
- **关闭自动翻译**：在仓库设置变量 `TRANSLATE_ENGINE=none`。

## 每日自动更新

`.github/workflows/topics-daily.yml` 每天北京时间 04:00 依次运行 `fetch-topics.js` → `fetch-trending.js` → `build-seo.js`，有变化则自动提交。服务器端用宝塔计划任务每 30 分钟执行 `server/sync-topics.sh`（`*/30 * * * *`），从仓库 raw / jsDelivr 双源拉取并校验，内容有变化才覆盖 `data/topics.js` 与 `data/trending.js`。因为 GitHub Actions 的 schedule 触发经常延迟 1~5 小时，靠服务器高频轮询兜底，比单次 07:00 同步更可靠。

启用前请在仓库 **Settings → Actions → General → Workflow permissions** 选择 **Read and write permissions**。宝塔站点的部署步骤见 [`server/上线更新步骤.md`](server/上线更新步骤.md)，每日更新链路说明见 [`server/Topics每日更新部署说明.md`](server/Topics每日更新部署说明.md)。

## 部署

纯静态站点，上传以下文件到任意静态托管 / 对象存储 / 服务器即可：

```
index.html
assets/  data/  favicon.svg  favicon-32.png  apple-touch-icon.png  og-cover.png
robots.txt  sitemap.xml  llms.txt  llms-full.txt
```

## 许可

代码以 [MIT License](LICENSE) 开源；词条内容整理自 Build on Vibe、VibeWerks、vibecod.ing、Cobalt Capture、Vibe Club、Glimfly 等公开词典及 Anthropic / GitHub / Cursor 官方文档，版权归原作者所有，仅供学习参考。

## 致谢

- 词条来源与补充参考：[Anthropic Skills](https://github.com/anthropics/skills)、[Vercel Web Interface Guidelines](https://github.com/vercel-labs/agent-skills)、[Impeccable](https://github.com/pbakaus/impeccable)、[Taste Skill](https://github.com/Leonxlnx/taste-skill) 等。
- 仓库数据来自 GitHub Search API 与 GitHub Trending 公开页面。
- 访问统计由 FlowLog 提供。
