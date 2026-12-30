/**
 * 仓库英文简介 → 中文（供 fetch-topics.js / fetch-trending.js 共用）
 *
 * 设计要点：
 * 1. 本地缓存 data/desc-zh-cache.json：key=repo，value={h:英文描述哈希, zh, src, at}
 *    - 描述未变则直接复用，不重复请求外部翻译服务；
 *    - 手工校对：直接改缓存里的 zh 并把 src 设为 "manual"，后续抓取不会覆盖。
 * 2. 翻译源降级：Google Translate(gtx) → MyMemory → 失败保留英文原文。
 *    GitHub Actions 运行在境外，Google 通常可用；本地/受限网络由 MyMemory 兜底。
 * 3. 已是中文的描述不翻译；技术专名做轻量还原，避免机翻破坏标识符。
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const CACHE_FILE = path.join(ROOT, "data", "desc-zh-cache.json");
const MAX_LEN = 240;
const PAUSE_MS = 120;

let cache = { _note: "仓库简介中文缓存。key 为 repo 小写；h 为英文描述指纹，改 zh 并设 src=manual 可人工校对且不被覆盖。", entries: {} };
try {
  const raw = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));
  if (raw && raw.entries && typeof raw.entries === "object") cache = raw;
} catch (e) { /* 首次运行无缓存 */ }

function hash(s) { return crypto.createHash("sha1").update(String(s)).digest("hex").slice(0, 14); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

/* 技术专名还原：机翻偶尔会把产品名译成普通词 */
const PROPER = [
  [/克劳德\s*代码/g, "Claude Code"],
  [/克劳德/g, "Claude"],
  [/代码克斯/g, "Codex"],
  [/模型上下文协议/g, "MCP"],
  [/视觉工作室\s*代码/g, "VS Code"],
  [/大语言模型/g, "LLM"],
  [/智能体技能/g, "Agent Skills"],
  /* 与本站词典术语保持一致 */
  [/氛围编码/g, "氛围编程"],
  [/AI\s*代理/g, "AI 智能体"],
  [/编码代理/g, "编码智能体"],
  [/设计代理/g, "设计智能体"],
  [/代理工作空间/g, "智能体工作空间"],
  [/代理工程/g, "智能体工程"],
  [/代理编写/g, "智能体编写"],
  [/黑客代理/g, "黑客智能体"],
  [/面向代理商/g, "面向智能体"],
  [/代币消耗/g, "token 消耗"],
];
function postFix(s) {
  let out = String(s || "").replace(/^["'「」\s]+|["'「」\s]+$/g, "");
  for (const [re, to] of PROPER) out = out.replace(re, to);
  return out.replace(/\s+/g, " ").trim();
}
/* 中文占比较高视为已是中文，跳过；中英混排仍整句翻译 */
function isChinese(s) {
  const t = String(s || "").replace(/\s/g, "");
  if (!t) return true;
  const cn = (t.match(/[\u4e00-\u9fff]/g) || []).length;
  return cn / t.length >= 0.25;
}
let googleDead = false;

async function fetchText(url, opts = {}, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.text();
  } finally { clearTimeout(timer); }
}

/* 翻译源 1：Google Translate 非官方轻量端点（快、质量好，境外可用） */
async function byGoogle(text) {
  if (googleDead) throw new Error("本轮已禁用 Google 源");
  const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=" + encodeURIComponent(text);
  const raw = await fetchText(url, { headers: { "User-Agent": "Mozilla/5.0" } }, 6000);
  const data = JSON.parse(raw);
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error("Google 返回格式异常");
  const out = data[0].map(seg => seg[0] || "").join("").trim();
  if (!out || out.toLowerCase() === text.toLowerCase()) throw new Error("Google 未返回译文");
  return postFix(out);
}

/* 翻译源 2：MyMemory（免费、无需密钥，受限网络兜底） */
async function byMyMemory(text) {
  const url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) +
    "&langpair=en|zh-CN&de=vibecoding%40sentxi.com";
  const raw = await fetchText(url, { headers: { "User-Agent": "Mozilla/5.0" } }, 9000);
  const data = JSON.parse(raw);
  const rd = data.responseData || {};
  if (Number(data.responseStatus) !== 200 || rd.quotaFinished || !rd.translatedText) {
    throw new Error(data.responseDetails || "MyMemory 不可用");
  }
  const out = postFix(rd.translatedText);
  if (!out || out.toLowerCase() === text.toLowerCase()) throw new Error("MyMemory 未返回译文");
  return out;
}

/**
 * 翻译一条英文简介；命中缓存或失败均返回可展示的字符串 / null
 * @returns {Promise<{zh:string|null, src:string}>}
 */
async function translateOne(repo, en) {
  const text = String(en || "").trim();
  if (!text || text.startsWith("（") || isChinese(text)) return { zh: null, src: "skip" };
  const key = String(repo || "").toLowerCase();
  const h = hash(text);
  const hit = cache.entries[key];
  if (hit && hit.h === h && hit.zh) {
    return { zh: hit.zh, src: hit.src || "cache" };
  }
  if (process.env.TRANSLATE_ENGINE === "none") return { zh: null, src: "disabled" };

  const clip = text.length > MAX_LEN ? text.slice(0, MAX_LEN).replace(/\s+\S*$/, "") + "…" : text;
  let zh = null, src = "none";
  for (const [name, fn] of [["google", byGoogle], ["mymemory", byMyMemory]]) {
    try {
      zh = await fn(clip);
      src = name;
      break;
    } catch (e) {
      if (name === "google" && !googleDead) {
        googleDead = true;
        console.log("    Google 源本轮不可用，后续直接使用 MyMemory");
      } else if (name !== "google") {
        console.log(`    ${name} 失败：${e.message}`);
      }
      await sleep(150);
    }
  }
  if (zh && key) {
    cache.entries[key] = { h, zh, src, at: new Date().toISOString() };
  }
  await sleep(PAUSE_MS);
  return { zh, src };
}

function saveCache() {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + "\n", "utf8");
}

/** 给已生成的数据文件补齐 descZh（不重新抓取 GitHub），供一次性回填使用 */
async function backfillDataFiles() {
  for (const e of Object.values(cache.entries || {})) {
    if (e && e.zh) e.zh = postFix(e.zh);
  }
  saveCache();
  for (const [file, key] of [["topics.js", "__TOPICS"], ["trending.js", "__TRENDING"]]) {
    const full = path.join(ROOT, "data", file);
    if (!fs.existsSync(full)) continue;
    let raw = fs.readFileSync(full, "utf8");
    const old = {};
    global.window = old;
    delete require.cache[require.resolve(full)];
    require(full);
    const data = old[key];
    const list = key === "__TOPICS"
      ? (data.topics || []).flatMap(g => g.items || [])
      : Object.values(data.periods || {}).flatMap(p => p.items || []);
    let n = 0;
    for (const it of list) {
      if (it.descZh) { it.descZh = postFix(it.descZh); continue; }
      const r = await translateOne(it.repo, it.desc);
      if (r.zh) { it.descZh = r.zh; n++; }
    }
    saveCache();
    raw = raw.replace(new RegExp("window\\." + key + " = [\\s\\S]*?;\\s*$"),
      "window." + key + " = " + JSON.stringify(data, null, 2) + ";\n");
    fs.writeFileSync(full, raw, "utf8");
    console.log(`${file}: 补齐中文 ${n} 条`);
  }
}

module.exports = { translateOne, saveCache, backfillDataFiles, cache };
