/**
 * SEO / LLM 抓取构建脚本
 * 1. 从 data/terms.js 生成 JSON-LD（schema.org DefinedTermSet）注入 index.html
 * 2. 生成 robots.txt / sitemap.xml / llms.txt / llms-full.txt
 * 词条数据变更后重跑：node scripts/build-seo.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE = "https://vibe.sentxi.com/"; // 上线域名，若变更改这里

global.window = {};
require(path.join(ROOT, "data", "terms.js"));
const { cats, terms } = global.window.__TERMS;

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const today = new Date().toISOString().slice(0, 10);

/* 出品方（企业露出）：Organization 结构化数据 */
const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE + "#organization",
  "name": "讯犀（大连）科技有限公司",
  "alternateName": ["讯犀科技", "SentXI"],
  "url": "https://www.sentxi.com/",
  "logo": SITE + "assets/sentxi-logo.svg",
  "description": "信创国产化运维 · IT 驻场 · 软件定制开发",
  "brand": { "@type": "Brand", "name": "讯犀科技 SentXI" },
};

/* ---------- 1. JSON-LD 注入 index.html ---------- */
const termSet = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "name": "Vibe Coding 词典",
  "alternateName": "Vibe Coding Dictionary",
  "url": SITE,
  "inLanguage": "zh-CN",
  "description": "覆盖 9 大分类的中英对照 AI 编程术语手册，每条词条含一句话定义与使用语境。",
  "dateModified": today,
  "publisher": {
    "@type": "Organization",
    "@id": SITE + "#organization",
    "name": "讯犀（大连）科技有限公司",
    "alternateName": "SentXI",
    "url": "https://www.sentxi.com/",
  },
  "hasDefinedTerm": terms.map(d => ({
    "@type": "DefinedTerm",
    "name": d.en,
    "alternateName": d.zh,
    "description": d.def,
    "inDefinedTermSet": SITE,
    "url": SITE + "#e-" + slug(d.en),
  })),
};

/* 精选 Skills 清单也进入结构化数据 */
let skillsList = null;
let skillItems = null;
const skillsPath = path.join(ROOT, "data", "skills.js");
if (fs.existsSync(skillsPath)) {
  global.window.__SKILLS = undefined;
  require(skillsPath);
  const S = global.window.__SKILLS;
  if (S && Array.isArray(S.groups)) {
    const items = S.groups.flatMap(g => g.items);
    skillItems = items;
    skillsList = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "精选 Agent Skills 仓库",
      "description": "GitHub 上活跃维护的 Agent Skills 与智能体工具仓库清单。",
      "numberOfItems": items.length,
      "itemListElement": items.map((it, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "SoftwareSourceCode",
          "name": it.repo,
          "description": it.desc,
          "codeRepository": "https://github.com/" + it.repo + (it.path ? "/" + it.path : ""),
        },
      })),
    };
  }
}

/* MCP 服务器目录也进入结构化数据 */
let mcpList = null;
let mcpItems = null;
const mcpPath = path.join(ROOT, "data", "mcp.js");
if (fs.existsSync(mcpPath)) {
  global.window.__MCP = undefined;
  require(mcpPath);
  const M = global.window.__MCP;
  if (M && Array.isArray(M.groups)) {
    const items = M.groups.flatMap(g => g.items);
    mcpItems = items;
    mcpList = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "精选 MCP 服务器",
      "description": "Model Context Protocol 服务器目录，按协议、研发、浏览器、数据、搜索与办公分组。",
      "numberOfItems": items.length,
      "itemListElement": items.map((it, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "SoftwareSourceCode",
          "name": it.repo,
          "description": it.desc,
          "codeRepository": "https://github.com/" + it.repo,
        },
      })),
    };
  }
}

/* GitHub Topics 每日榜单也进入结构化数据 */
let topicsList = null;
let topicItems = null;
const topicsPath = path.join(ROOT, "data", "topics.js");
if (fs.existsSync(topicsPath)) {
  global.window.__TOPICS = undefined;
  require(topicsPath);
  const T = global.window.__TOPICS;
  if (T && Array.isArray(T.topics)) {
    topicItems = T.topics.flatMap(g => g.items.map(it => ({ ...it, topic: g.id })));
    topicsList = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "GitHub Topics 每日最新",
      "description": `近 ${T.windowDays || 7} 天活跃并按星标排序的开源仓库，每日更新。更新于 ${T.updated}。`,
      "numberOfItems": topicItems.length,
      "itemListElement": topicItems.map((it, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "SoftwareSourceCode",
          "name": it.repo,
          "description": it.descZh || it.desc,
          "codeRepository": "https://github.com/" + it.repo,
          "keywords": it.topic,
          "programmingLanguage": it.lang && it.lang !== "—" ? it.lang : undefined,
        },
      })),
    };
  }
}

/* GitHub Trending 每日榜单也进入结构化数据 */
let trendingList = null;
let trendingItems = null;
const trendingPath = path.join(ROOT, "data", "trending.js");
if (fs.existsSync(trendingPath)) {
  global.window.__TRENDING = undefined;
  require(trendingPath);
  const R = global.window.__TRENDING;
  if (R && R.periods) {
    trendingItems = (R.periods.daily && R.periods.daily.items ? R.periods.daily.items : []).map(it => ({ ...it, period: "daily" }));
    trendingList = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "GitHub Trending 今日热榜",
      "description": `GitHub Trending 每日热门开源仓库，更新于 ${R.updated}。`,
      "numberOfItems": trendingItems.length,
      "itemListElement": trendingItems.map((it, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "SoftwareSourceCode",
          "name": it.repo,
          "description": it.descZh || it.desc,
          "codeRepository": "https://github.com/" + it.repo,
          "programmingLanguage": it.lang && it.lang !== "—" ? it.lang : undefined,
        },
      })),
    };
  }
}

const payload = [termSet, org, skillsList, mcpList, topicsList, trendingList].filter(Boolean);
const jsonldBlock = `<script type="application/ld+json">\n${JSON.stringify(payload, null, 2)}\n</script>`;

const indexPath = path.join(ROOT, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const start = html.indexOf("<!--SEO:JSONLD:START-->");
const end = html.indexOf("<!--SEO:JSONLD:END-->");
if (start < 0 || end < 0) throw new Error("index.html 缺少 JSON-LD 锚点注释");
html = html.slice(0, start) + "<!--SEO:JSONLD:START-->\n" + jsonldBlock + "\n" + html.slice(end);
fs.writeFileSync(indexPath, html, "utf8");
console.log(`index.html：已注入 JSON-LD（${terms.length} 个 DefinedTerm）`);

/* ---------- 2. robots.txt ---------- */
fs.writeFileSync(path.join(ROOT, "robots.txt"),
`User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
`, "utf8");
console.log("已生成 robots.txt");

/* ---------- 3. sitemap.xml ---------- */
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`, "utf8");
console.log("已生成 sitemap.xml");

/* ---------- 4. llms.txt（LLM 友好的站点摘要） ---------- */
const catLine = c => {
  const n = terms.filter(t => t.cat === c.id).length;
  return `- **${c.zh}（${c.en}）**：${n} 个词条`;
};
fs.writeFileSync(path.join(ROOT, "llms.txt"),
`# Vibe Coding 词典

> 中英对照的 Vibe Coding（氛围编程）术语手册，收录 ${terms.length} 个词条、${cats.length} 个分类。每个词条含英文名、中文译名、一句话定义与使用语境。内容合并自公开词典与 Anthropic / GitHub / Cursor 官方文档。

站点：${SITE}
出品方：讯犀（大连）科技有限公司（讯犀科技 SentXI）— 信创国产化运维 · IT 驻场 · 软件定制开发，官网 https://www.sentxi.com/
更新：${today}
协议：允许抓取与引用，注明来源即可。

## 分类
${cats.map(catLine).join("\n")}

## 精选 Agent Skills 仓库
${skillItems ? skillItems.map(it => `- ${it.repo}（${it.tag}）：${it.desc} https://github.com/${it.repo}`).join("\n") : "（无）"}

## 精选 MCP 服务器
${mcpItems ? mcpItems.map(it => `- ${it.repo}（${it.tag}）：${it.desc} https://github.com/${it.repo}`).join("\n") : "（无）"}

## GitHub Topics 每日最新${topicItems ? `（更新于 ${global.window.__TOPICS.updated}，近 ${global.window.__TOPICS.windowDays} 天活跃、按星标排序）` : ""}
${topicItems ? topicItems.map(it => `- #${it.topic} ${it.repo}（★${it.stars}，${it.lang}，推送 ${it.pushed}）：${it.descZh || it.desc} https://github.com/${it.repo}`).join("\n") : "（无）"}

## GitHub Trending 每日热榜${trendingItems ? `（更新于 ${global.window.__TRENDING.updated}）` : ""}
${trendingItems ? trendingItems.map(it => `- #${it.rank} ${it.repo}（★${it.stars}，今日 +${it.delta}，${it.lang}）：${it.descZh || it.desc} https://github.com/${it.repo}`).join("\n") : "（无）"}

## 完整词条内容
见 ${SITE}llms-full.txt（纯 Markdown，含全部词条定义）。
`, "utf8");
console.log("已生成 llms.txt");

/* ---------- 5. llms-full.txt（全部词条纯文本） ---------- */
const lines = [`# Vibe Coding 词典 · 全部词条`, ``,
  `> ${terms.length} 个词条，中英对照，含定义与使用语境。来源 ${SITE}`, ``];
for (const c of cats) {
  const items = terms.filter(t => t.cat === c.id)
    .sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || a.en.localeCompare(b.en));
  lines.push(`## ${c.zh}（${c.en}）`, ``);
  for (const t of items) {
    lines.push(`### ${t.en} — ${t.zh}`);
    lines.push(`定义：${t.def}`);
    if (t.note) lines.push(`语境：${t.note}`);
    lines.push(`链接：${SITE}#e-${slug(t.en)}`, ``);
  }
}
fs.writeFileSync(path.join(ROOT, "llms-full.txt"), lines.join("\n"), "utf8");
console.log("已生成 llms-full.txt");
