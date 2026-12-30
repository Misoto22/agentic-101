// Cuts a picture out of its flat backdrop, in place. `data` is raw RGBA. A pixel closer to the backdrop than `lo` goes, one further than `hi` stays.
// An enclosed patch on average further than `far` is part of the thing (a white face, not a gap between two spokes) and stays whole, as does one under `hole` pixels.
// What is left of the backdrop's grain, in pieces under `crumb` pixels, goes too.
export function cut(data, w, h, { lo: LO = 13, hi: HI = 42, far = Infinity, hole = 260, crumb = 0 } = {}) {
  // The backdrop shades a little across the picture, so its colour is blended from the four corners.
  const corner = (cx, cy) => { const s = [0, 0, 0]; let n = 0; for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const i = ((cy ? h - 1 - y : y) * w + (cx ? w - 1 - x : x)) * 4; for (let c = 0; c < 3; c++) s[c] += data[i + c]; n++; } return s.map((v) => v / n); };
  const k = [corner(0, 0), corner(1, 0), corner(0, 1), corner(1, 1)];
  const alpha = new Float32Array(w * h), apart = new Float32Array(w * h), back = (x, y, c) => (k[0][c] * (1 - x / w) + k[1][c] * (x / w)) * (1 - y / h) + (k[2][c] * (1 - x / w) + k[3][c] * (x / w)) * (y / h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, d = Math.hypot(...[0, 1, 2].map((c) => data[i * 4 + c] - back(x, y, c))); apart[i] = d; alpha[i] = Math.min(1, Math.max(0, (d - LO) / (HI - LO))); }
  // Only backdrop that reaches the edge, or a sizeable hole, is cut: a small pale patch on a model stays solid.
  const seen = new Uint8Array(w * h), keep = new Uint8Array(w * h);
  for (let s = 0; s < w * h; s++) { if (seen[s] || alpha[s] > 0.5) continue; const q = [s]; seen[s] = 1; let edge = false; for (let n = 0; n < q.length; n++) { const p = q[n], x = p % w, y = (p / w) | 0; if (!x || !y || x === w - 1 || y === h - 1) edge = true; for (const [a, ok] of [[p - 1, x > 0], [p + 1, x < w - 1], [p - w, y > 0], [p + w, y < h - 1]]) if (ok && !seen[a] && alpha[a] <= 0.5) { seen[a] = 1; q.push(a); } } const mean = q.reduce((sum, p) => sum + apart[p], 0) / q.length;
    if (!edge && (q.length < hole || mean > far)) for (const p of q) keep[p] = 1; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let a = keep[i] ? 1 : alpha[i];
    if (a < 1 && a > 0) { let near = false; for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const j = i + dy * w + dx; if (j >= 0 && j < w * h && !alpha[j] && !keep[j]) { near = true; break; } } if (!near) a = 1; }
    if (a > 0 && a < 1) for (let c = 0; c < 3; c++) data[i * 4 + c] = Math.max(0, Math.min(255, (data[i * 4 + c] - back(x, y, c) * (1 - a)) / a));
    data[i * 4 + 3] = Math.round(a * 255);
  }
  const met = new Uint8Array(w * h), solid = (i) => data[i * 4 + 3] > 0;
  if (crumb) for (let s = 0; s < w * h; s++) { if (met[s] || !solid(s)) continue; const q = [s]; met[s] = 1; for (let n = 0; n < q.length; n++) { const p = q[n], x = p % w; for (const [a, ok] of [[p - 1, x > 0], [p + 1, x < w - 1], [p - w, p >= w], [p + w, p < w * (h - 1)]]) if (ok && !met[a] && solid(a)) { met[a] = 1; q.push(a); } } if (q.length < crumb) for (const p of q) data[p * 4 + 3] = 0; }
}
