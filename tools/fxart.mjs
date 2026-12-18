#!/usr/bin/env node
// Đợt CE: dựng hiệu ứng kỹ năng từ pixelfx (MIT, tools/art/src/pixelfx) thành một ảnh ghép trong game/fxart.js.
// Mỗi hiệu ứng: vẽ ở fps thấp hơn, cắt sát viền chung của mọi khung, giới hạn số khung, rồi xếp kệ vào ảnh rộng AW.
//   node tools/fxart.mjs            ghi game/fxart.js
//   node tools/fxart.mjs --dry      chỉ in kích thước
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), PX = join(HERE, "art/src/pixelfx");
const { createFrame, clearFrame, createFx, composite } = await import(pathToFileURL(join(PX, "src/core/index.js")).href);
const { encodePNG } = await import(pathToFileURL(join(PX, "png.mjs")).href);

// [khóa trong game, hiệu ứng pixelfx, fps, số khung tối đa, tùy chọn]
export const FX = [
  ["slash", "melee/sword-slash", 20, 8],
  ["thrust", "melee/thrust", 20, 8],
  ["crit", "impacts/crit-hit", 20, 10],
  ["drain", "shadow/life-steal", 15, 12],
  ["quake", "nature/quake", 12, 12],
  ["blizz", "ice/blizzard-vortex", 12, 16],
  ["stone", "nature/earth-spike", 12, 10],
  ["meteor", "fire/meteor", 12, 12],
  ["shield", "holy/divine-shield", 12, 12],
  ["night", "shadow/eclipse", 10, 12],
  ["poison", "nature/poison-cloud", 10, 14],
  ["heal", "holy/heal-aoe", 12, 10],
  ["smite", "holy/smite", 12, 10],
  ["breath", "fire/fire-breath", 12, 10],
];
const AW = 2048, dry = process.argv.includes("--dry");

async function render([key, id, fps, cap, opt]) {
  const mod0 = await import(pathToFileURL(join(PX, "src/fx", id + ".js")).href);
  const meta = { fps: 30, loop: false, duration: 1, options: {}, ...mod0.meta }, mod = { ...mod0, meta };
  const [W, H] = meta.size, [OX, OY] = meta.origin;
  const n0 = Math.max(1, Math.round(meta.duration * fps) + (meta.loop ? 0 : 1)), step = Math.max(1, Math.ceil(n0 / cap));
  const f = createFrame(W, H, 0, 0), fx = createFx(mod, { x: OX, y: OY, ...(opt || {}) }), all = [];
  for (let i = 0; i < n0; i++) {
    if (i > 0) fx.update(1 / fps);
    clearFrame(f); fx.draw(f);
    if (i % step == 0) all.push(composite(f, new Uint8ClampedArray(W * H * 4), null));
  }
  // khung trống ở cuối (hiệu ứng tắt hẳn) bỏ đi
  while (all.length > 1 && !all[all.length - 1].some((v, i) => i % 4 == 3 && v)) all.pop();
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (const d of all) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
  if (x1 < 0) { x0 = y0 = 0; x1 = y1 = 0 }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  return { key, id, w, h, x0, y0, W, frames: all, px: OX - x0, py: OY - y0, fps: fps / step, loop: !!meta.loop, dur: meta.duration };
}

const L = [];
for (const e of FX) L.push(await render(e));
L.sort((a, b) => b.h - a.h);
// xếp kệ: mỗi hiệu ứng một dải, xuống dòng khi tràn
let cx = 0, cy = 0, rowH = 0;
const pos = [];
for (const e of L) {
  const cols = Math.max(1, Math.min(e.frames.length, Math.floor(AW / e.w))), rows = Math.ceil(e.frames.length / cols), bw = cols * e.w, bh = rows * e.h;
  if (cx + bw > AW) { cx = 0; cy += rowH; rowH = 0 }
  pos.push({ e, x: cx, y: cy, cols }); cx += bw; rowH = Math.max(rowH, bh);
}
const AH = cy + rowH, tot = AW * AH * 4;
for (const { e, cols } of pos) console.log(e.key.padEnd(7), e.id.padEnd(22), `${e.w}x${e.h}`, 'khung', e.frames.length, 'fps', +e.fps.toFixed(1), 'cột', cols, e.loop ? 'lặp' : '');
console.log(`ảnh ghép ${AW}x${AH}, ${(tot / 1e6).toFixed(1)} MB khi giải nén`);
if (!dry) {
  const img = new Uint8ClampedArray(tot), F = {};
  for (const { e, x, y, cols } of pos) {
    e.frames.forEach((d, i) => {
      const ox = x + (i % cols) * e.w, oy = y + Math.floor(i / cols) * e.h;
      for (let yy = 0; yy < e.h; yy++) { const s = ((yy + e.y0) * e.W + e.x0) * 4; img.set(d.subarray(s, s + e.w * 4), ((oy + yy) * AW + ox) * 4) }
    });
    F[e.key] = [x, y, e.w, e.h, e.frames.length, cols, e.px, e.py, +e.fps.toFixed(3), e.loop ? 1 : 0];
  }
  const png = encodePNG(AW, AH, img);
  const out = `// Hiệu ứng kỹ năng (Đợt CE) — tạo bằng node tools/fxart.mjs từ pixelfx (MIT, Copyright (c) 2026 Patch; Hugo Duprez). Không sửa tay.\n// f[khóa] = [x, y, rộng khung, cao khung, số khung, số cột, tâm x, tâm y, fps, lặp]\nwindow.FXA={src:"data:image/png;base64,${Buffer.from(png).toString("base64")}",f:${JSON.stringify(F)}};\n`;
  writeFileSync(join(HERE, "../game/fxart.js"), out);
  console.log(`game/fxart.js ${(out.length / 1024).toFixed(0)} KB`);
}
