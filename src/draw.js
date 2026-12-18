import { fmt } from "./math";
export const colors = [
  "#ed468d",
  "#8660ed",
  "#00a394",
  "#e2811c",
  "#338cea",
  "#c65441",
];
export function sample(fn, x) {
  try {
    return fn(x);
  } catch {
    return NaN;
  }
}
export function draw(canvas, functions, [cx, cy, span], dark, trace) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const d = Math.min(devicePixelRatio, 3),
    s = w / span;
  canvas.width = w * d;
  canvas.height = h * d;
  const ctx = canvas.getContext("2d");
  ctx.scale(d, d);
  ctx.fillStyle = dark ? "#251e34" : "#fffdfd";
  ctx.fillRect(0, 0, w, h);
  const ox = w / 2 - cx * s,
    oy = h / 2 + cy * s;
  const step = 10 ** Math.floor(Math.log10(52 / s));
  const unit = [1, 2, 5, 10].find((k) => k * step * s >= 45) * step;
  function line(x, y, u, v, color, width = 1) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  }
  const axis = dark ? "#b2a1c3" : "#98849d";
  ctx.fillStyle = dark ? "#dccce7" : "#775e7b";
  ctx.font = "12px system-ui";
  const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
  for (let i = 0; i < 2; i++) {
    const max = i ? h : w,
      origin = i ? oy : ox;
    const delta = (unit * s) / 4;
    for (let k = Math.ceil(-origin / delta), n = 0; n < 300; n++, k++) {
      const pos = origin + k * delta;
      if (pos > max) break;
      const color =
        k === 0
          ? axis
          : dark
            ? k % 4
              ? "#312940"
              : "#443652"
            : k % 4
              ? "#f7eff5"
              : "#ebdeeb";
      if (i) line(0, pos, w, pos, color);
      else line(pos, 0, pos, h, color);
      if (k % 4 === 0 && (!i || k))
        ctx.fillText(
          fmt(((i ? -1 : 1) * k * unit) / 4),
          i ? clamp(ox + 5, 4, w - 42) : pos + 3,
          i ? pos - 4 : clamp(oy + 16, 15, h - 4),
        );
    }
  }
  functions.forEach((fn, i) => {
    if (!fn) return;
    ctx.beginPath();
    ctx.strokeStyle = colors[i];
    ctx.lineWidth = 2.7;
    ctx.lineJoin = "round";
    let last = NaN;
    for (let u = 0; u <= w; u += 0.5) {
      const y = oy - s * sample(fn, (u - ox) / s);
      if (Number.isFinite(y) && Math.abs(y) < h * 20) {
        if (Number.isFinite(last) && Math.abs(last - y) < h) ctx.lineTo(u, y);
        else ctx.moveTo(u, y);
        last = y;
      } else last = NaN;
    }
    ctx.stroke();
    if (trace !== null) {
      const x = ox + s * trace,
        y = oy - s * sample(fn, trace);
      line(x, 0, x, h, axis);
      if (Number.isFinite(y)) {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = colors[i];
        ctx.fill();
      }
    }
  });
}
