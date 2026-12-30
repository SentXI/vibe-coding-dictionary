/**
 * 内容与结构总校验（2026-12-30 版）
 * 运行：node scripts/check-update.js
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const js = fs.readFileSync(path.join(ROOT, "assets", "app.js"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "assets", "style.css"), "utf8");
const checks = [];
const add = (n, p) => checks.push([n, !!p]);

/* 视图与导航 */
["dict","cheat","skills","mcp","topics","trending"].forEach(t =>
  add(`${t} 视图存在`, html.includes(`id="view-${t}"`)));
add("侧栏六个导航", (html.match(/class="nav-link[^"]*"[^>]*data-nav="/g) || []).length === 6);
add("路由脚本", js.includes("initRouter"));
add("Trending 渲染脚本", js.includes("GitHub Trending 渲染"));
add("外链安全属性", html.includes('rel="noopener noreferrer"'));

/* 资源加载顺序 */
["assets/style.css","data/terms.js","data/skills.js","data/mcp.js","data/topics.js","data/trending.js","assets/app.js"]
  .forEach(f => add(`引用 ${f}`, html.includes(`href="${f}"`) || html.includes(`src="${f}"`) || html.includes(`href="${f}?`) || html.includes(`src="${f}?`)));
add("数据先于 app.js", html.indexOf("data/trending.js") < html.indexOf("assets/app.js"));

/* 文案与 SEO */
add("描述含 Skills", html.includes("Agent Skills"));
add("描述含 MCP", html.includes("MCP"));
add("描述含 Topics", html.includes("GitHub Topics"));
add("描述含 Trending", html.includes("Trending"));
add("JSON-LD 锚点", html.includes("<!--SEO:JSONLD:START-->") && html.includes("<!--SEO:JSONLD:END-->"));
add("canonical", html.includes('rel="canonical" href="https://vibe.sentxi.com/"'));
add("主题色与亮暗变量", html.includes('name="theme-color"') && css.includes('data-theme="dark"'));

/* 标签配对 */
const open = (html.match(/<div/g) || []).length, close = (html.match(/<\/div>/g) || []).length;
add(`div 配对 ${open}/${close}`, open === close);
const so = (html.match(/<section/g) || []).length, sc = (html.match(/<\/section>/g) || []).length;
add(`section 配对 ${so}/${sc}`, so === sc);

/* 数据 */
global.window = {};
require(path.join(ROOT, "data", "terms.js"));
require(path.join(ROOT, "data", "skills.js"));
require(path.join(ROOT, "data", "mcp.js"));
require(path.join(ROOT, "data", "topics.js"));
require(path.join(ROOT, "data", "trending.js"));
const T = window.__TERMS, S = window.__SKILLS, M = window.__MCP, TP = window.__TOPICS, TR = window.__TRENDING;
const ids = new Set(T.cats.map(c => c.id));
add("词条数 220", T.terms.length === 220);
add("分类合法", T.terms.every(t => ids.has(t.cat)));
add("字段完整", T.terms.every(t => t.en && t.zh && t.def));
add("英文名无重复", new Set(T.terms.map(t => t.en.toLowerCase())).size === T.terms.length);

const repos = S.groups.flatMap(g => g.items);
add(`Skills 仓库数 ${repos.length}`, repos.length >= 24);
add("Skills 仓库格式合法", repos.every(r => /^[\w.-]+\/[\w.-]+$/.test(r.repo)));
add("Skills 仓库描述齐全", repos.every(r => r.desc && r.tag && r.stars > 0));
add("Skills 分组 5 个", S.groups.length === 5);

const mcpRepos = M.groups.flatMap(g => g.items);
add("MCP 服务数 25", mcpRepos.length === 25);
add("MCP 仓库格式合法", mcpRepos.every(r => /^[\w.-]+\/[\w.-]+$/.test(r.repo)));
add("MCP 仓库描述齐全", mcpRepos.every(r => r.desc && r.tag && r.stars > 0));
add("MCP 说明完整", M.notes.length === 4 && M.notes.every(n => n.tag && n.title && n.text));

const topicItems = TP.topics.flatMap(g => g.items);
add("Topics 分组 8 个", TP.topics.length === 8);
add("Topics 条目 48 条", topicItems.length === 48, topicItems.length + " 条");
add("Topics 字段完整", topicItems.every(r => /^[\w.-]+\/[\w.-]+$/.test(r.repo) && r.stars > 0 && r.desc && r.pushed && r.lang));
add("Topics 中文描述覆盖 ≥90%", topicItems.filter(r => r.descZh || /[\u4e00-\u9fff]/.test(r.desc || "")).length / topicItems.length >= .9);

const daily = (TR.periods.daily && TR.periods.daily.items) || [];
const allTrend = Object.values(TR.periods).flatMap(p => p.items || []);
add(`Trending 今日榜 ${daily.length} 条`, daily.length > 0);
add("Trending 字段完整", daily.every(r => /^[\w.-]+\/[\w.-]+$/.test(r.repo) && r.rank > 0 && typeof r.delta === "number" && r.desc));
add("Trending 中文描述覆盖 ≥90%", allTrend.filter(r => r.descZh || /[\u4e00-\u9fff]/.test(r.desc || "")).length / allTrend.length >= .9);

let ok = true;
for (const [n, p] of checks) { console.log((p ? "PASS" : "FAIL") + " " + n); if (!p) ok = false; }
console.log("\n分类分布：" + T.cats.map(c => `${c.zh} ${T.terms.filter(t => t.cat === c.id).length}`).join(" · "));
process.exit(ok ? 0 : 1);
