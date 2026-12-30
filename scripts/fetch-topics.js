/**
 * GitHub Topics 每日抓取脚本
 * - 跟踪 8 个与 Vibe Coding 生态相关的 topics
 * - 口径：近 7 天有推送（pushed:>since），按 stars 降序，每个 topic 取前 6 个
 * - 输出：data/topics.js（window.__TOPICS，与 data/skills.js、data/mcp.js 同风格）
 * - 认证：设置 GITHUB_TOKEN 环境变量可将搜索限流从 10 次/分钟提升至 30 次/分钟
 * - 失败保护：单个 topic 抓取失败时沿用旧文件中的该组数据并标记 stale
 *
 * 本地运行：node scripts/fetch-topics.js
 * 定时运行：.github/workflows/topics-daily.yml（每日北京时间 06:00）
 */
const fs = require("fs");
const path = require("path");
const { translateOne, saveCache } = require("./translate-desc");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "data", "topics.js");
const DAYS = 7;
const PER_TOPIC = 6;
const PAUSE_MS = 900;

const TOPICS = [
  { id: "vibe-coding",              zh: "氛围编程",       en: "Vibe Coding",              color: "#5eead4" },
  { id: "agent-skills",             zh: "智能体技能",     en: "Agent Skills",             color: "#a78bfa" },
  { id: "mcp",                      zh: "模型上下文协议", en: "Model Context Protocol",   color: "#fbbf24" },
  { id: "claude-code",              zh: "Claude Code",    en: "Claude Code CLI",          color: "#f87171" },
  { id: "ai-coding",                zh: "AI 编程",        en: "AI Coding",                color: "#34d399" },
  { id: "coding-agent",             zh: "编程智能体",     en: "Coding Agent",             color: "#60a5fa" },
  { id: "context-engineering",      zh: "上下文工程",     en: "Context Engineering",      color: "#fb923c" },
  { id: "spec-driven-development",  zh: "规格驱动开发",   en: "Spec-Driven Development",  color: "#c084fc" },
];

function isoDateUTC(d) {
  return d.toISOString().slice(0, 10);
}
function beijingStamp(d) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(d).replace(/\//g, "-");
}
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function clean(s) {
  return String(s || "").replace(/\s+/g, " ").trim().slice(0, 200);
}

/* 优先原生 fetch；本地 Windows 证书链异常时用 curl 兜底 */
async function getJSON(url) {
  const headers = {
    "User-Agent": "vibe-coding-dictionary-topics",
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;

  let text = null;
  try {
    const res = await fetch(url, { headers });
    if (res.status === 403 || res.status === 429) {
      const wait = Number(res.headers.get("retry-after") || 20);
      if (wait > 0 && wait <= 60) {
        console.log(`  限流，等待 ${wait}s 后重试…`);
        await sleep(wait * 1000);
        const retry = await fetch(url, { headers });
        if (!retry.ok) throw new Error("HTTP " + retry.status);
        text = await retry.text();
      } else {
        throw new Error("HTTP " + res.status);
      }
    } else if (!res.ok) {
      throw new Error("HTTP " + res.status);
    } else {
      text = await res.text();
    }
  } catch (err) {
    if (process.platform !== "win32") throw err;
    console.log(`  fetch 失败（${err.message}），改用 curl…`);
    const { execFileSync } = require("child_process");
    const args = ["-sS", "--ssl-no-revoke", "-H", "User-Agent: " + headers["User-Agent"],
      "-H", "Accept: " + headers.Accept];
    if (headers.Authorization) args.push("-H", headers.Authorization);
    args.push(url);
    text = execFileSync("curl", args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  }
  const data = JSON.parse(text);
  if (data.message && !data.items) throw new Error("API 错误: " + data.message);
  return data;
}

/* 读取旧数据，用于单组失败时降级保留 */
let prev = null;
if (fs.existsSync(OUT)) {
  const old = {};
  global.window = old;
  try {
    delete require.cache[require.resolve(OUT)];
    require(OUT);
    prev = old.__TOPICS;
  } catch (e) {
    prev = null;
  }
}

(async () => {
  const now = new Date();
  const since = isoDateUTC(new Date(now.getTime() - DAYS * 86400 * 1000));
  const groups = [];
  let failed = 0;

  for (const t of TOPICS) {
    const q = encodeURIComponent(`topic:${t.id} pushed:>${since}`);
    const url = `https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=${PER_TOPIC}`;
    try {
      const data = await getJSON(url);
      const items = (data.items || []).map(r => ({
        repo: r.full_name,
        stars: r.stargazers_count,
        lang: r.language || "—",
        pushed: (r.pushed_at || "").slice(0, 10),
        desc: clean(r.description) || "（该仓库暂无简介）",
      }));
      let zhCount = 0;
      for (const it of items) {
        const r = await translateOne(it.repo, it.desc);
        if (r.zh) { it.descZh = r.zh; zhCount++; }
      }
      saveCache();
      groups.push({
        id: t.id, zh: t.zh, en: t.en, color: t.color,
        total: data.total_count || 0,
        stale: false,
        items,
      });
      console.log(`OK  ${t.id.padEnd(26)} total=${data.total_count} 取 ${items.length} 条，中文 ${zhCount} 条`);
    } catch (e) {
      failed++;
      const oldGroup = prev && (prev.topics || []).find(g => g.id === t.id);
      if (oldGroup) {
        for (const it of oldGroup.items || []) {
          if (!it.descZh) {
            const r = await translateOne(it.repo, it.desc);
            if (r.zh) it.descZh = r.zh;
          }
        }
        saveCache();
        groups.push({ ...oldGroup, stale: true });
        console.log(`WARN ${t.id} 抓取失败（${e.message}），沿用旧数据 ${oldGroup.items.length} 条`);
      } else {
        groups.push({ ...t, total: 0, stale: true, items: [] });
        console.log(`FAIL ${t.id} 抓取失败（${e.message}）且无旧数据`);
      }
    }
    await sleep(PAUSE_MS);
  }

  const payload = {
    updated: beijingStamp(now),
    fetchedAt: now.toISOString(),
    windowDays: DAYS,
    perTopic: PER_TOPIC,
    source: "GitHub Search API (sort=stars, pushed:>since)",
    topics: groups,
  };

  const out = `/* =========================================================
 * Vibe Coding 词典 · GitHub Topics 每日最新
 * 自动生成，请勿手改：node scripts/fetch-topics.js
 * 口径：近 ${DAYS} 天有推送，按 stars 降序，每个 topic 取前 ${PER_TOPIC} 个
 * 更新时间：${payload.updated}（北京时间）
 * 字段：id / zh / en / color / total / stale / items[repo,stars,lang,pushed,desc,descZh?]
 * ========================================================= */
window.__TOPICS = ${JSON.stringify(payload, null, 2)};
`;
  fs.writeFileSync(OUT, out, "utf8");
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  console.log(`\n已写入 ${path.relative(ROOT, OUT)}：${groups.length} 个 topics，${count} 条仓库，更新时间 ${payload.updated}`);
  process.exit(failed === groups.length && groups.length > 0 ? 1 : 0);
})();
