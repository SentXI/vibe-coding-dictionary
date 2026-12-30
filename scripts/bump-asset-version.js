/**
 * 更新静态资源缓存版本号
 * - 把 index.html 中 style.css / app.js / data/*.js 的 ?v= 改为当天（北京时间）
 * - 同一天内再次发版时，自动顺延字母后缀（如 20261230c → 20261230d），避免命中旧缓存
 * - 站点静态资源默认缓存 12 小时；改版发版前运行一次，可让老访客立即拿到新文件
 *
 * 用法：node scripts/bump-asset-version.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const FILE = path.join(ROOT, "index.html");
const V = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date()).replace(/\//g, "");

let html = fs.readFileSync(FILE, "utf8");
let n = 0;
html = html.replace(
  /((?:href|src)="(?:assets\/style\.css|assets\/app\.js|data\/(?:terms|skills|mcp|topics|trending)\.js))\?v=([0-9a-z]+)"/g,
  (m, base, ver) => {
    let next = V;
    if (ver.startsWith(V)) {
      const tail = ver.slice(V.length);
      next = V + (tail ? String.fromCharCode(tail.charCodeAt(tail.length - 1) + 1) : "a");
    }
    n++;
    return `${base}?v=${next}"`;
  }
);
fs.writeFileSync(FILE, html, "utf8");
console.log(`已更新 ${n} 处资源版本号`);
