/**
 * 纯 Node 生成 OG 封面图 og-cover.png（1200x630，无第三方依赖）
 * 暗色底 + 双色微光 + V 标志 + 9 分类色块网格
 * 用法：node scripts/gen-og.js
 */
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const ROOT = path.join(__dirname, "..");
const W = 1200, H = 630;

/* ---------- PNG 编码（同 gen-icons.js） ---------- */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function writePNG(file, w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  fs.writeFileSync(file, Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]));
  console.log("saved", file);
}

/* ---------- 场景定义 ---------- */
const CAT_COLORS = ["#5eead4","#a78bfa","#60a5fa","#f472b6","#fbbf24","#fb923c","#f87171","#34d399","#94a3b8"]
  .map(hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)));
const V_POLY = [[16,15],[27,49],[37,49],[48,15],[39.5,15],[32,39],[24.5,15]];
function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function inRoundedRect(x, y, w, h, r) {
  if (x < 0 || x > w || y < 0 || y > h) return false;
  const cx = Math.max(r, Math.min(w - r, x));
  const cy = Math.max(r, Math.min(h - r, y));
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

// 左侧 V 标志：64 坐标系 → 256px，圆角底
const ICON = { x: 120, y: 187, s: 256 / 64 };
// 右侧 3x3 分类色块网格
const GRID = { x: 660, y: 155, cell: 80, gap: 40, r: 18 };

function sample(x, y) {
  // 底色
  let r = 10, g = 13, b = 19;
  // 双色微光
  const glows = [
    { cx: 140, cy: -60, rad: 560, c: [94, 234, 212], k: 0.10 },
    { cx: 1140, cy: -80, rad: 520, c: [167, 139, 250], k: 0.10 },
  ];
  for (const gl of glows) {
    const d = Math.hypot(x - gl.cx, y - gl.cy) / gl.rad;
    const a = Math.max(0, 1 - d) * gl.k;
    r += gl.c[0] * a; g += gl.c[1] * a; b += gl.c[2] * a;
  }
  // V 标志底板
  const ix = x - ICON.x, iy = y - ICON.y;
  if (ix >= 0 && ix < 256 && iy >= 0 && iy < 256 && inRoundedRect(ix, iy, 256, 256, 56)) {
    r = 15; g = 20; b = 29;
    const lx = ix / ICON.s, ly = iy / ICON.s;
    if (inPoly(lx, ly, V_POLY)) { r = 94; g = 234; b = 212; }
    else if ((lx - 46) ** 2 + (ly - 47) ** 2 <= 16) { r = 167; g = 139; b = 250; }
  }
  // 分类色块
  const gx = x - GRID.x, gy = y - GRID.y;
  if (gx >= 0 && gy >= 0) {
    const col = Math.floor(gx / (GRID.cell + GRID.gap));
    const row = Math.floor(gy / (GRID.cell + GRID.gap));
    if (col < 3 && row < 3) {
      const lx = gx - col * (GRID.cell + GRID.gap);
      const ly = gy - row * (GRID.cell + GRID.gap);
      if (inRoundedRect(lx, ly, GRID.cell, GRID.cell, GRID.r)) {
        const c = CAT_COLORS[row * 3 + col];
        r = c[0]; g = c[1]; b = c[2];
      }
    }
  }
  return [Math.min(255, Math.round(r)), Math.min(255, Math.round(g)), Math.min(255, Math.round(b))];
}

const SS = 2; // 2x2 超采样
const buf = Buffer.alloc(W * H * 4);
for (let py = 0; py < H; py++) {
  for (let px = 0; px < W; px++) {
    let r = 0, g = 0, b = 0;
    for (let sy = 0; sy < SS; sy++)
      for (let sx = 0; sx < SS; sx++) {
        const c = sample(px + (sx + 0.5) / SS, py + (sy + 0.5) / SS);
        r += c[0]; g += c[1]; b += c[2];
      }
    const n = SS * SS, i = (py * W + px) * 4;
    buf[i] = Math.round(r / n);
    buf[i + 1] = Math.round(g / n);
    buf[i + 2] = Math.round(b / n);
    buf[i + 3] = 255;
  }
}
writePNG(path.join(ROOT, "og-cover.png"), W, H, buf);
