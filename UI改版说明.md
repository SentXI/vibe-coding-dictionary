# UI 改版说明 · Index Desk 视觉系统

## 一、参考的 GitHub UI Skills

这次先查了 GitHub 上主流的前端设计 Agent Skills，并读了它们的 `SKILL.md` 原文，按「定方向 → 做设计 → 审细节」分工选用：

| Skill | 仓库 | 本次用到的方法 |
|---|---|---|
| `frontend-design` | `anthropics/skills/tree/main/skills/frontend-design` | 先定视觉方向与 token 再写代码；对照它的「AI 默认套路清单」逐项纠偏 |
| `web-design-guidelines` | `vercel-labs/agent-skills/tree/main/skills/web-design-guidelines` | 焦点状态、触控尺寸、`aria-live`、语义链接、`theme-color`、`prefers-reduced-motion`、不在渲染中读布局 |
| `impeccable` | `pbakaus/impeccable` | Read 模式：结构为理解服务；信息密度与扫读效率优先；改版而非修补 |
| `taste-skill` | `Leonxlnx/taste-skill` | 去掉装饰性细线、全大写 eyebrow、编号、卡片三件套；克制动效 |
| `ui-ux-pro-max-skill` | `nextlevelbuilder/ui-ux-pro-max-skill` | 色彩、字型与无障碍检查清单 |
| `emilkowalski/skills` | `emilkowalski/skills` | 过渡只列具体属性，不用 `transition: all` |

这 6 个仓库已加入页面「Skills → UI 与前端设计」分组，可一键跳转原项目。

## 二、旧版为什么不友好

对照 `frontend-design` 点名的默认套路，旧版命中了三项：

1. 米色纸底 + 衬线大标题 + 强调色，属于典型的「AI 生成页面」配色；
2. 细线分隔、零圆角、报纸式密集分栏，读 220 条词条时层级偏平；
3. 全大写小标签（Appendix）、中点串联元信息、小号等宽字当标签，属于无信息量的模板装饰。

加上 5 个标签全挤在顶部，侧栏没有分类直达，手机上分类条和字母索引互相挤压，查词效率不高。

## 三、新设计方向：索引台（Index Desk）

**定位**：面向中文开发者的技术索引与阅读台（Read + Operate 模式），视觉安静、信息务实，把注意力留给词条和榜单本身。

### 配色

| 语义 | 亮色 | 暗色 | 说明 |
|---|---|---|---|
| 页面底 | `#f4f6fa` | `#0d1421` | 冷白雾 / 深靛蓝，不用米色 |
| 内容面 | `#ffffff` | `#151f30` | 检索框、词条表与列表底色 |
| 浅底 | `#edf2f8` | `#1c293d` | 分类头、分段控件、行 hover |
| 主文字 | `#101a2b` | `#eef3fb` | 高对比深墨 |
| 次文字 | `#37465c` | `#ccd7e7` | 释义正文 |
| 辅助文字 | `#55667d` | `#98a9c1` | 元信息 |
| 强调色 | `#1a56db` | `#7db2ff` | 单一钴蓝，无渐变、无霓虹 |
| 正向增量 | `#0a7a5a` | `#4fd6a8` | 「常用」标签与 Trending 新增星标 |

实测对比度：亮色最低 **4.71:1**，暗色最低 **6.12:1**，全部满足 WCAG AA（≥4.5:1）。

### 字体与排版

- 中文与英文统一用无衬线系统字体，去掉衬线大标题；等宽字体只用于仓库名、代码片段与数字。
- 数字统一 `tabular-nums`，标题启用 `text-wrap: balance`。
- 去掉全大写 eyebrow、中点串联元信息、装饰性编号；只在 Trending 排行榜这类真实有序内容里保留序号。

### 布局与结构

1. **桌面端左侧固定索引栏**：6 个视图入口（带数量）、9 个分类直达、A–Z 首字母跳转、数据来源说明；右侧为内容台，检索与阅读互不干扰。
2. **移动端顶部横向导航**：6 个视图横向切换，分类条独占一行，字母索引按需展开，避免互相挤压。
3. **词典以搜索为主角**：48px 高检索框、`/` 快捷键提示、下拉建议与键盘操作、9 个分类 chips、舒适/紧凑行距切换（记忆到本地）。
4. **词条改「索引行」**：左列术语 + 中文名 + 常用标记，右列一句话定义与语境；分类内连续成表，去掉重复卡片边框与阴影，扫读更快。
5. **Skills / MCP / Topics 改「仓库行」**：一行一个仓库，名称、标签、星标、简介、语言色点与分组header，替代原先两列等高卡片盒。
6. **新增 Trending 热榜**：今日 / 本周 / 本月分段切换，保留 GitHub 原榜排名与周期新增星标，直链原榜。
7. **榜单简介中文化**：Topics 与 Trending 的仓库描述默认显示自动翻译的中文（悬停可见英文原文），工具条提供「英文原文 / 显示中文」切换并记忆选择；译文由每日抓取链路自动更新与缓存，可人工校对。

## 四、文件变化

- `index.html`：从 4172 行精简到约 3300 行（JSON-LD 仍内联供搜索引擎与大模型抓取），主体改为六视图骨架。
- `assets/style.css`（新增）：完整设计令牌、亮暗主题、响应式与打印样式。
- `assets/app.js`（新增）：从内联脚本拆出，保留全部检索能力并新增密度切换与 Trending 渲染。
- `data/skills.js`：新增「UI 与前端设计」分组（+6，共 24 个仓库）。
- `data/trending.js`（新增）：GitHub Trending 三周期 52 条真实数据。
- `scripts/fetch-trending.js`、`scripts/translate-desc.js`、`data/desc-zh-cache.json`、`scripts/build-seo.js`、`.github/workflows/topics-daily.yml`、`server/sync-topics.sh`、`server/Topics每日更新部署说明.md`：每日自动更新链路与中文描述翻译缓存。
