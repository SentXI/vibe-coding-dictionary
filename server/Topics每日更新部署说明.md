# GitHub Topics & Trending 每日更新 · 部署说明

## 工作原理

```
GitHub Actions（每日北京 04:00，实际常延迟 1~5 小时）
  ├─ fetch-topics.js   → GitHub Search API：8 个 topics × 近 7 天活跃 × 按星标取前 6
  ├─ fetch-trending.js → https://github.com/trending：今日 / 本周 / 本月 三个榜单
  ├─ translate-desc.js → 仓库英文简介自动译为中文并缓存（Google → MyMemory 降级，失败保留英文）
  └─ build-seo.js      → 重建 JSON-LD、llms.txt、sitemap.xml（中文描述优先）→ 自动提交回仓库
        │
        ▼（raw.githubusercontent.com / jsDelivr CDN）
宝塔计划任务（每 30 分钟轮询：*/30 * * * *）
  └─ server/sync-topics.sh 下载并校验 → 内容有变化才覆盖 data/topics.js 与 data/trending.js
        │
        ▼
vibe.sentxi.com/#/topics 与 #/trending 展示最新榜单
```

网站本身仍是纯静态；任一环节失败，页面继续显示上一次的数据，不会白屏。

## 本地已准备好的文件

| 文件                                   | 作用                                                     |
| ------------------------------------ | ------------------------------------------------------ |
| `scripts/fetch-topics.js`            | Topics 抓取脚本（8 个 topics，共 48 条，含失败沿用旧数据保护）              |
| `scripts/fetch-trending.js`          | Trending 抓取脚本（daily / weekly / monthly，含失败沿用旧数据保护）     |
| `scripts/translate-desc.js`          | 英文简介翻译模块（缓存命中不重复请求；Google → MyMemory 降级；术语统一）          |
| `data/desc-zh-cache.json`            | 中文译文缓存（当前 76 条，仅生成端仓库需要，网站不必上传）                        |
| `.github/workflows/topics-daily.yml` | 每日定时工作流（cron `0 20 * * *` = 北京 04:00，支持手动触发）           |
| `data/topics.js`                     | Topics 数据（48 条，含 `desc` 英文原文与 `descZh` 中文译文）           |
| `data/trending.js`                   | Trending 数据（3 个周期共 52 条，含 `desc` 与 `descZh`）           |
| `index.html`                         | 六视图导航（词典 / 速查 / Skills / MCP / Topics / 热榜）            |
| `assets/style.css`、`assets/app.js`   | 新版视觉系统与交互脚本（从 index.html 拆出，便于维护）                      |
| `scripts/build-seo.js`               | Topics 与 Trending 均进入 JSON-LD、`llms.txt`、`sitemap.xml` |
| `server/sync-topics.sh`              | 服务器端同步脚本（一次同步两个数据文件）                                   |

## 第一步：GitHub 侧（约 5 分钟）

1. 在 GitHub 新建一个**公开仓库**（例如 `vibe-coding-dictionary`）。
2. 把本地项目推送上去（包含 `index.html`、`assets/`、`data/`、`scripts/`、`server/`、`llms*.txt`、`robots.txt`、`sitemap.xml`、图标文件；`.github/` 目录不要漏）：


   ```bash
   git init
   git add .
   git commit -m "init vibe coding dictionary"
   git branch -M main
   git remote add origin https://github.com/SentXI/vibe-coding-dictionary.git
   git push -u origin main
   ```
3. 进入仓库 → **Actions** 标签 → 左侧 **Daily GitHub Topics & Trending** → 点 **Run workflow** 手动跑一次，确认绿色成功，且 `data/topics.js` 与 `data/trending.js` 的更新时间变为当天。
   - 首次运行需翻译新出现的仓库简介，约 1 分钟；此后绝大多数条目命中 `data/desc-zh-cache.json`，每次约 20 秒。
   - 后续会自动在每天北京时间 04:00 运行（GitHub 定时任务常有 1~5 小时延迟，服务器端每 30 分钟轮询同步兜底）。
   - 工作流使用 `secrets.GITHUB_TOKEN`，搜索 API 限额 30 次/分钟，抓取 8 个 topic 绰绰有余；Trending 解析公开页面，不消耗 API 额度；翻译走免费公共接口，无需配置密钥。

## 第二步：服务器侧（约 3 分钟）

1. 把 `server/sync-topics.sh` 上传到 `/www/scripts/`（建议放在网站根目录之外，避免脚本被公网访问），编辑第 8 行：
   ```bash
   REPO="SentXI/vibe-coding-dictionary"
   ```
2. 先手动执行一次验证：
```bash
bash /www/scripts/sync-topics.sh
```
   看到 `[topics.js]` 与 `[trending.js]` 两行「已同步到」即成功。
3. 宝塔面板 → **计划任务** → 添加 **Shell 脚本**任务：
   - 任务名称：`同步 GitHub Topics 与 Trending`
   - 执行周期：**每 30 分钟**（Cron：`*/30 * * * *`）
   - 脚本内容：`bash /www/scripts/sync-topics.sh`
   - 说明：GitHub Actions 的 `schedule` 触发经常延迟 1~5 小时，只在 07:00 同步一次会漏掉当天更新；脚本内容不变时不会覆盖文件，高频轮询无副作用。
4. 关闭 `/data/` 的长缓存（否则访客浏览器会把 `data/topics.js`、`data/trending.js` 缓存 12 小时，服务器更新后仍看到旧榜）：
   宝塔 → 网站 → `vibe.sentxi.com` → 设置 → 配置文件，在 `location ~ .*\.(js|css)?$` 之前加一段：
   ```nginx
   location ^~ /data/ {
       expires -1;
   }
   ```
   保存后执行 `curl -I https://vibe.sentxi.com/data/trending.js`，`Cache-Control` 应变为 `no-cache`。
5. 删除历史遗留的公开备份文件：`/www/wwwroot/vibe_dictionary/data/topics.js.bak`、`trending.js.bak`（新版脚本已把备份改到 `/www/backup/vibe_dictionary_data/`，不再写入网站目录）。

## 第三步：首次上线网站文件

本次改版涉及配色、布局、结构与新视图，建议全量上传覆盖以下文件（保持 `assets/` 与 `data/` 目录结构）：

```
index.html
assets/style.css
assets/app.js
data/skills.js          # 新增「UI 与前端设计」分组，共 24 个仓库
data/trending.js        # 新增：GitHub Trending 三周期榜单
data/topics.js          # 若有更新一并覆盖
llms.txt
llms-full.txt
sitemap.xml
robots.txt
```

打开 `https://vibe.sentxi.com/`，应看到左侧索引栏 + 右侧内容台；打开 `#/trending` 应看到今日榜排名与新增星标，且简介默认为中文；打开 `#/topics` 点击「英文原文」可切回 GitHub 原始英文描述（选择会记忆在本地）；打开 `#/skills` 应看到 5 个分组、24 个仓库。

## 验证清单

- [ ] GitHub Actions 手动运行成功，`data/topics.js` 与 `data/trending.js` 的 `updated` 是当天北京时间
- [ ] 服务器手动执行 `sync-topics.sh` 成功，两个数据文件与仓库一致
- [ ] `#/trending` 显示原榜排名、今日/本周/本月切换、新增星标与「查看 GitHub 原榜」链接
- [ ] `#/topics` 显示 8 个 topic 分组，筛选条可点，仓库简介为中文，「英文原文 / 显示中文」切换正常
- [ ] `#/trending` 仓库简介为中文，鼠标悬停可看英文原文
- [ ] `#/skills` 显示 5 个分组（含 UI 与前端设计 6 项）
- [ ] 词典搜索、分类筛选、A–Z 跳转、行距密度切换、亮暗主题、移动端横向导航均正常
- [ ] 访问 `https://vibe.sentxi.com/llms.txt` 能看到「GitHub Trending 每日热榜」段

## 常见问题

| 现象                         | 原因与处理                                                                                |
| -------------------------- | ------------------------------------------------------------------------------------ |
| Actions 报 403 / rate limit | 稍后点「Re-run jobs」；Topics 脚本自带限流等待重试                                                   |
| Actions 报 push 失败          | 仓库 Settings → Actions → General → Workflow permissions 选「Read and write permissions」 |
| Trending 抓取提示「页面结构可能已变化」   | GitHub 改版了 HTML 结构；脚本会沿用上次缓存，需更新 `scripts/fetch-trending.js` 的选择器                    |
| 服务器脚本两个源都失败                | 服务器无法直连 GitHub 且 jsDelivr 被墙；可改用国内可访问的镜像，或在 Actions 里增加一步直接部署到服务器（SSH / 宝塔 API）      |
| 网站显示「数据暂未加载」               | `data/trending.js` 或 `data/topics.js` 未上传，检查对应 URL 是否 200                            |
| 页面没有样式 / 搜索无效              | `assets/style.css`、`assets/app.js` 未上传到网站目录                                          |
| 早上看榜单还是昨天的                | GitHub Actions 定时任务延迟（实测比设定时间晚 4~5 小时）。服务器计划任务改为每 30 分钟轮询即可自动追上；同时确认 `/data/` 已设为 `no-cache`，否则旧缓存会保留 12 小时 |
| 数据超过 2 天没变                 | 检查 Actions 最近一次运行是否成功、宝塔计划任务日志是否有报错；页面会显示滞后提示，但不会白屏                                  |
| 个别仓库简介仍是英文                 | 当时两个翻译源都不可用或原描述无简介；下一轮会基于缓存自动重试，也可手工补 `data/desc-zh-cache.json`                      |
| 某条中文译得不准确                  | 编辑 `data/desc-zh-cache.json` 中对应 repo 的 `zh`，把 `src` 改为 `manual`，下次抓取会保留你的译文不覆盖      |
| 想把仓库设为私有                   | raw 和 jsDelivr 都需要鉴权，需改用带 `Authorization` 头的下载方式，或让 Actions 直接推送文件到服务器               |

## 自定义调整

- **改跟踪的 topics / 每类条数 / 天数**：编辑 `scripts/fetch-topics.js` 顶部的 `TOPICS`、`PER_TOPIC`、`DAYS`。
- **改 Trending 周期或条数**：编辑 `scripts/fetch-trending.js` 顶部的 `PERIODS`；页面仅展示 `daily / weekly / monthly` 三个按钮。
- **改更新频率**：编辑 `.github/workflows/topics-daily.yml` 的 `cron` 与 `server/sync-topics.sh` 的计划任务周期，两者保持同步即可。
- **关闭自动翻译**：在 GitHub Actions 里设变量 `TRANSLATE_ENGINE=none`，页面会只显示英文原文；重新启用后运行 `node -e 'require("./scripts/translate-desc").backfillDataFiles()'` 可一次性补齐中文。
