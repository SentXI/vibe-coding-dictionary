/**
 * 一次性拆分脚本：从 vibe-coding-dictionary.html 抽取 CATS + DATA
 * 生成 data/terms.js，并产出新的 index.html（动态加载数据版）
 * 用法：node scripts/split-data.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "vibe-coding-dictionary.html");
const html = fs.readFileSync(SRC, "utf8");

// ---- 1. 定位数据块：<script> const CATS = [...] ... const DATA = [...]; </script>
const dataStart = html.indexOf("<script>\nconst CATS =");
if (dataStart < 0) throw new Error("未找到数据块起点");
const dataEnd = html.indexOf("</script>", dataStart) + "</script>".length;
const dataBlock = html.slice(dataStart, dataEnd);

const m = dataBlock.match(/const CATS = (\[[\s\S]*?\]);\s*const DATA = (\[[\s\S]*?\]);/);
if (!m) throw new Error("CATS/DATA 抽取失败");
const cats = new Function("return " + m[1])();
const terms = new Function("return " + m[2])();
console.log(`抽取完成：${cats.length} 个分类，${terms.length} 个词条`);

// ---- 2. 生成 data/terms.js（保持可手读的格式）
function fmt(arr, indent) {
  return arr.map(d =>
    JSON.stringify(d, null, 2)
      .split("\n")
      .map((l, i) => (i === 0 ? l : indent + l))
      .join("\n")
  ).join(",\n");
}
const banner =
`/* =========================================================
 * Vibe Coding 词典 · 数据文件
 * 新增/修改词条只需编辑下面的 terms 数组，每个对象字段：
 *   en   英文术语（必填）
 *   zh   中文译名（必填）
 *   cat  分类 id，取值见 cats（必填）
 *   def  一句话定义（必填）
 *   note 使用语境/背景（可选）
 *   pin  置顶到分类首位（可选，1 = 置顶）
 * ========================================================= */
window.__TERMS = {
  cats: [
`;
const termsJs =
  banner +
  fmt(cats, "    ") +
  `
  ],
  terms: [
` +
  fmt(terms, "    ") +
  `
  ]
};
`;
fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "data", "terms.js"), termsJs, "utf8");
console.log("已生成 data/terms.js");

// ---- 3. 生成 index.html：原 UI 不动，数据改为外链加载
let out = html.slice(0, dataStart) + '<script src="data/terms.js"></script>' + html.slice(dataEnd);
out = out.replace(
  "/* ---------- 渲染 ---------- */\nconst state = {q:\"\", cat:\"all\"};",
  "/* ---------- 渲染 ---------- */\nconst CATS = window.__TERMS.cats;\nconst DATA  = window.__TERMS.terms;\nconst state = {q:\"\", cat:\"all\"};"
);
// 分类数改为动态
out = out.replace('<span>分类 <b>9</b></span>', '<span>分类 <b id="catTotal">—</b></span>');
out = out.replace(
  'document.getElementById("total").textContent = DATA.length;',
  'document.getElementById("total").textContent = DATA.length;\ndocument.getElementById("catTotal").textContent = CATS.length;'
);
fs.writeFileSync(path.join(ROOT, "index.html"), out, "utf8");
console.log("已生成 index.html");
