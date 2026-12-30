/**
 * 布局重构校验：视图、导航、数据、样式与脚本完整性
 * 运行：node scripts/check-layout.js
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");
const html = read("index.html");
const css = read("assets/style.css");
const js = read("assets/app.js");

let ok = true;
const check = (name, pass, extra = "") => {
  console.log((pass ? "PASS " : "FAIL ") + name + (extra ? "  " + extra : ""));
  if (!pass) ok = false;
};

/* 1. 顶栏与导航 */
check("顶栏存在", html.includes('id="topbar"'));
const nav = [...html.matchAll(/class="nav-link[^"]*"[^>]*data-nav="([a-z]+)"/g)].map(m => m[1]);
check("侧栏为 6 项且顺序正确", nav.join(",") === "dict,cheat,skills,mcp,topics,trending", nav.join(","));
const mnav = [...html.matchAll(/class="mnav-link[^"]*"[^>]*data-nav="([a-z]+)"/g)].map(m => m[1]);
check("移动端导航 6 项一致", mnav.join(",") === nav.join(","), mnav.join(","));
check("语义导航元素", (html.match(/<nav\b/g) || []).length === 2);

/* 2. 视图 */
const views = [...html.matchAll(/<section class="view" data-tab="([a-z]+)" id="view-([a-z]+)"[^>]*?( hidden)?>/g)]
  .map(m => ({ tab: m[1], id: m[2], hidden: !!m[3] }));
check("视图为 6 个", views.length === 6, views.map(v => v.tab).join(","));
check("视图 id/标签一致", views.every(v => v.tab === v.id));
check("仅词典视图默认展开", views.filter(v => !v.hidden).length === 1 && views.find(v => !v.hidden).tab === "dict");
check("视图 aria-labelledby 语义", (html.match(/aria-labelledby="view-title-/g) || []).length === 6);

/* 3. 关键节点 */
const has = id => html.includes(`id="${id}"`);
["q", "list", "chips", "alpha", "count", "total", "catTotal", "densityBtn", "densityLabel",
 "sideCats", "sideAlpha", "topNote", "srStatus",
 "skillsList", "skillsFoot", "skillTotal", "skillGroupTotal",
 "mcpNotes", "mcpList", "mcpFoot", "mcpTotal", "mcpGroupTotal",
 "topicFilter", "topicsList", "topicsFoot", "topicTotal", "topicGroupTotal", "topicUpdatedLabel",
 "periodSeg", "trendingList", "trendingFoot", "trendingTotal", "trendingUpdatedLabel", "sourceLink",
 "themeBtn", "navN-dict", "navN-skills", "navN-mcp", "navN-topics", "navN-trending",
 "clearQ", "suggestList", "alphaToggle"].forEach(id => check(`节点 #${id}`, has(id)));

/* 3b. 无障碍与设计规范 */
check("skip-link", html.includes('class="skip-link"'));
check("focus-visible 焦点环", css.includes(":focus-visible{outline:2px solid var(--focus)"));
check("chips aria-pressed", html.includes('aria-pressed="true"'));
check("结果区 aria-live", html.includes('aria-live="polite"'));
check("减少动效", css.includes("prefers-reduced-motion:reduce"));
check("明暗对比度变量", css.includes("--muted:#55667d") && css.includes("--muted:#98a9c1"));
check("theme-color 元标签", html.includes('name="theme-color"'));
check("触控目标 ≥34px", css.includes("min-height:34px") && css.includes("min-height:46px"));
check("简介语言切换按钮", (html.match(/data-lang-btn/g) || []).length === 2 && js.includes("vc-desc-lang"));
check("无 transition: all 反模式", !css.includes("transition: all"));
check("全局工具函数 esc/slug", js.includes("function esc(s)") && js.includes("function slug(s)"));
check("搜索防抖与 URL 同步", js.includes("setTimeout(()=>{") && js.includes('searchParams.set("q"'));
check("移动端吸顶检索栏", css.includes(".mobile-nav{") && css.includes("position:sticky"));
check("移动端字母索引可展开", css.includes(".alpha.open{display:flex}"));

/* 4. 资源引用 */
["assets/style.css", "assets/app.js", "data/terms.js", "data/skills.js",
 "data/mcp.js", "data/topics.js", "data/trending.js"].forEach(f => check(`引用 ${f}`, html.includes(`href="${f}"`) || html.includes(`src="${f}"`) || html.includes(`href="${f}?`) || html.includes(`src="${f}?`)));
check("FlowLog 统计脚本", html.includes('data-site="se348yww"'));
check("路由含 trending", js.includes('"dict", "cheat", "skills", "mcp", "topics", "trending"'));
check("脚本语法", (() => { try { new Function(js); return true; } catch (e) { console.log("  ", e.message); return false; } })());

/* 5. 标签闭合粗查 */
const cnt = re => (html.match(re) || []).length;
check("div 配对", cnt(/<div\b/g) === cnt(/<\/div>/g), `${cnt(/<div\b/g)}/${cnt(/<\/div>/g)}`);
check("section 配对", cnt(/<section\b/g) === cnt(/<\/section>/g), `${cnt(/<section\b/g)}/${cnt(/<\/section>/g)}`);
check("nav 配对", cnt(/<nav\b/g) === cnt(/<\/nav>/g), `${cnt(/<nav\b/g)}/${cnt(/<\/nav>/g)}`);
check("a 配对", cnt(/<a\b/g) === cnt(/<\/a>/g), `${cnt(/<a\b/g)}/${cnt(/<\/a>/g)}`);

/* 6. 数据完整性 */
global.window = {};
require(path.join(ROOT, "data", "terms.js"));
require(path.join(ROOT, "data", "skills.js"));
require(path.join(ROOT, "data", "mcp.js"));
require(path.join(ROOT, "data", "topics.js"));
require(path.join(ROOT, "data", "trending.js"));
const D = global.window;

check("MCP 数据可加载", !!D.__MCP && Array.isArray(D.__MCP.groups));
check("Topics 数据可加载", !!D.__TOPICS && Array.isArray(D.__TOPICS.topics));
check("Trending 数据可加载", !!D.__TRENDING && !!D.__TRENDING.periods);
if (D.__TRENDING) {
  const P = D.__TRENDING.periods;
  check("Trending 三周期齐全", ["daily","weekly","monthly"].every(k => P[k] && Array.isArray(P[k].items)));
  check("Trending 条目字段完整", ["daily","weekly","monthly"].every(k =>
    P[k].items.every(i => /^[\w.-]+\/[\w.-]+$/.test(i.repo) && i.rank > 0 && i.desc && typeof i.delta === "number")));
  check("Trending 时间戳与来源", !!D.__TRENDING.updated && D.__TRENDING.source === "https://github.com/trending");
}
const uiGroup = D.__SKILLS && D.__SKILLS.groups.find(g => g.id === "ui-design");
check("UI 设计 Skills 分组存在", !!uiGroup && uiGroup.items.length >= 5, uiGroup ? uiGroup.items.length + " 项" : "");

process.exit(ok ? 0 : 1);
