/**
 * GitHub Trending 每日抓取脚本
 * - 抓取 https://github.com/trending 的 daily / weekly / monthly 三个榜单
 * - GitHub Trending 无官方 API，本脚本解析公开页面 HTML（字段与官方页面保持一致）
 * - 输出：data/trending.js（window.__TRENDING）
 * - 失败保护：某一周期抓取失败时沿用旧文件中的该周期数据并标记 stale
 *
 * 本地运行：node scripts/fetch-trending.js
 * 定时运行：.github/workflows/topics-daily.yml（每日北京时间 06:00）
 */
const fs = require("fs");
const path = require("path");
const { translateOne, saveCache } = require("./translate-desc");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "data", "trending.js");
const BASE = "https://github.com/trending";
const PAUSE_MS = 1200;
const PERIODS = [
  { id: "daily",   since: "daily",   zh: "今日", unit: "stars today" },
  { id: "weekly",  since: "weekly",  zh: "本周", unit: "stars this week" },
  { id: "monthly", since: "monthly", zh: "本月", unit: "stars this month" },
];

function beijingStamp(d) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(d).replace(/\//g, "-");
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function clean(s) {
  return String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/\s+/g, " ").trim().slice(0, 300);
}
function num(s) { return Number(String(s || "0").replace(/,/g, "")) || 0; }

async function getHTML(url) {
  const headers = {
    "User-Agent": "Mozilla/5.0 (compatible; VibeCodingDictionary/1.0; +https://vibe.sentxi.com/)",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-US,en;q=0.9",
  };
  let text = null;
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error("HTTP " + res.status);
    text = await res.text();
  } catch (err) {
    if (process.platform !== "win32") throw err;
    console.log(`  fetch 失败（${err.message}），改用 curl…`);
    const { execFileSync } = require("child_process");
    text = execFileSync("curl", ["-sS", "--ssl-no-revoke", "-L", "--max-time", "40",
      "-H", "User-Agent: " + headers["User-Agent"], url],
      { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  }
  if (!text || text.indexOf('class="Box-row"') < 0) {
    throw new Error("未解析到 Trending 列表（页面结构可能已变化）");
  }
  return text;
}

function parseTrending(html, period) {
  const articles = html.split('<article class="Box-row">').slice(1);
  const items = [];
  for (const raw of articles) {
    const block = raw.slice(0, raw.indexOf("</article>"));
    const repoM = block.match(/<h2 class="h3 lh-condensed">[\s\S]*?href="\/([^"/]+\/[^"?#]+)"/);
    if (!repoM) continue;
    const repo = repoM[1].trim();
    const descM = block.match(/<p class="col-9 color-fg-muted my-1[^"]*">([\s\S]*?)<\/p>/);
    const langM = block.match(/itemprop="programmingLanguage">([^<]+)</);
    const colorM = block.match(/repo-language-color" style="background-color:\s*(#[0-9a-fA-F]{6})/);
    const starM = block.match(/href="\/[^"]+\/stargazers"[^>]*>([\s\S]*?)<\/a>/);
    const forkM = block.match(/href="\/[^"]+\/forks"[^>]*>([\s\S]*?)<\/a>/);
    const deltaM = block.match(/([\d,]+)\s+stars\s+(?:today|this week|this month)/);
    items.push({
      rank: items.length + 1,
      repo,
      desc: descM ? clean(descM[1]) : "（该仓库暂无简介）",
      lang: langM ? clean(langM[1]) : "—",
      langColor: colorM ? colorM[1] : "#8b98aa",
      stars: starM ? num(clean(starM[1])) : 0,
      forks: forkM ? num(clean(forkM[1])) : 0,
      delta: deltaM ? num(deltaM[1]) : 0,
    });
  }
  if (!items.length) throw new Error("Trending 列表为空");
  return items;
}

/* 读取旧数据，用于单周期失败时降级保留 */
let prev = null;
if (fs.existsSync(OUT)) {
  const old = {};
  global.window = old;
  try {
    delete require.cache[require.resolve(OUT)];
    require(OUT);
    prev = old.__TRENDING;
  } catch (e) { prev = null; }
}

(async () => {
  const now = new Date();
  const periods = {};
  let failed = 0;

  for (const p of PERIODS) {
    const url = p.since === "daily" ? BASE : `${BASE}?since=${p.since}`;
    try {
      const html = await getHTML(url);
      const items = parseTrending(html, p);
      let zhCount = 0;
      for (const it of items) {
        const r = await translateOne(it.repo, it.desc);
        if (r.zh) { it.descZh = r.zh; zhCount++; }
      }
      saveCache();
      periods[p.id] = { id: p.id, zh: p.zh, unit: p.unit, stale: false, items };
      console.log(`OK  ${p.id.padEnd(8)} 取 ${items.length} 条，中文 ${zhCount} 条，首位 ${items[0].repo} (+${items[0].delta})`);
    } catch (e) {
      failed++;
      const old = prev && prev.periods && prev.periods[p.id];
      if (old) {
        for (const it of old.items || []) {
          if (!it.descZh) {
            const r = await translateOne(it.repo, it.desc);
            if (r.zh) it.descZh = r.zh;
          }
        }
        saveCache();
        periods[p.id] = { ...old, stale: true };
        console.log(`WARN ${p.id} 抓取失败（${e.message}），沿用旧数据 ${old.items.length} 条`);
      } else {
        periods[p.id] = { id: p.id, zh: p.zh, unit: p.unit, stale: true, items: [] };
        console.log(`FAIL ${p.id} 抓取失败（${e.message}）且无旧数据`);
      }
    }
    await sleep(PAUSE_MS);
  }

  const payload = {
    updated: beijingStamp(now),
    fetchedAt: now.toISOString(),
    source: BASE,
    periods,
  };
  const out = `/* =========================================================
 * Vibe Coding 词典 · GitHub Trending 每日榜单
 * 自动生成，请勿手改：node scripts/fetch-trending.js
 * 来源：${BASE}（daily / weekly / monthly）
 * 更新时间：${payload.updated}（北京时间）
 * 字段：periods[period].items[rank,repo,desc,descZh?,lang,langColor,stars,forks,delta]
 * ========================================================= */
window.__TRENDING = ${JSON.stringify(payload, null, 2)};
`;
  fs.writeFileSync(OUT, out, "utf8");
  const total = Object.values(periods).reduce((n, p) => n + p.items.length, 0);
  console.log(`\n已写入 ${path.relative(ROOT, OUT)}：3 个周期，${total} 条仓库，更新时间 ${payload.updated}`);
  process.exit(failed === PERIODS.length ? 1 : 0);
})();
