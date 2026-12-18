export const fmt = (n) =>
  Number.isFinite(n) ? String(+n.toPrecision(12)) : "—";
const check = (n) => {
  if (!Number.isFinite(n)) throw Error("domain");
  return n;
};
function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw Error("domain");
  let r = 1;
  while (n > 1) r *= n--;
  return r;
}
export function compile(input, angle = "RAD", ans = 0, memory = 0) {
  if (input.length > 300) throw Error("syntax");
  const unit = angle === "DEG" ? Math.PI / 180 : 1;
  const f = {
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    log: Math.log10,
    ln: Math.log,
    log2: Math.log2,
    exp: Math.exp,
    abs: Math.abs,
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round,
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    sin: (x) => Math.sin(x * unit),
    cos: (x) => Math.cos(x * unit),
    tan: (x) =>
      Math.abs(Math.cos(x * unit)) < 1e-14 ? NaN : Math.tan(x * unit),
    asin: (x) => Math.asin(x) / unit,
    acos: (x) => Math.acos(x) / unit,
    atan: (x) => Math.atan(x) / unit,
    min: Math.min,
    max: Math.max,
    hypot: Math.hypot,
    mod: (a, b) => a % b,
    ncr: (n, r) => factorial(n) / factorial(r) / factorial(n - r),
    npr: (n, r) => factorial(n) / factorial(n - r),
  };
  const constants = { pi: Math.PI, e: Math.E, ans, m: memory };
  const tokens =
    input
      .toLowerCase()
      .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 15))
      .replaceAll("٫", ".")
      .replaceAll("،", ",")
      .replaceAll("π", " pi ")
      .replaceAll("−", "-")
      .replaceAll("×", "*")
      .replaceAll("÷", "/")
      .replaceAll("√", "sqrt")
      .match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|log2|[a-z]+|[^\s]/g) || [];
  let i = 0,
    usesX = false;
  function expect(t) {
    if (tokens[i++] !== t) throw Error("syntax");
  }
  function parse(min = 0) {
    const t = tokens[i++];
    let a;
    if (t === "-" || t === "+") {
      const b = parse(3);
      a = (x) => (t === "-" ? -b(x) : b(x));
    } else if (t === "(") {
      a = parse();
      expect(")");
    } else if (t === "x") {
      usesX = true;
      a = (x) => x;
    } else if (Object.hasOwn(constants, t)) a = () => constants[t];
    else if (Object.hasOwn(f, t)) {
      expect("(");
      const args = [parse()];
      while (tokens[i] === ",") {
        i++;
        args.push(parse());
      }
      expect(")");
      if (
        args.length !==
        (["min", "max", "hypot", "mod", "ncr", "npr"].includes(t) ? 2 : 1)
      )
        throw Error("syntax");
      a = (x) => check(f[t](...args.map((fn) => fn(x))));
    } else if (Number.isFinite(Number(t))) a = () => Number(t);
    else throw Error("syntax");
    while (i < tokens.length) {
      let op = tokens[i];
      const l = a;
      if (op === "!" || op === "%") {
        i++;
        a = op === "!" ? (x) => factorial(l(x)) : (x) => l(x) / 100;
        continue;
      }
      const implicit = op === "(" || /^[a-z]/.test(op);
      if (implicit) op = "*";
      const p = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 4 }[op];
      if (!p || p < min) break;
      if (!implicit) i++;
      const b = parse(op === "^" ? p : p + 1);
      a = (x) => {
        const u = l(x),
          v = b(x);
        return check(
          op === "+"
            ? u + v
            : op === "-"
              ? u - v
              : op === "*"
                ? u * v
                : op === "/"
                  ? u / v
                  : u ** v,
        );
      };
    }
    return a;
  }
  const fn = parse();
  if (i !== tokens.length) throw Error("syntax");
  return Object.assign((x) => check(fn(x)), { usesX });
}

export function analyze(fn, a, b, kind) {
  if (
    !Number.isFinite(a) ||
    (["area", "root"].includes(kind) && !Number.isFinite(b))
  )
    throw Error("domain");
  if (kind === "value") return fn(a);
  if (kind === "slope") {
    const h = 1e-5 * Math.max(1, Math.abs(a));
    return check((fn(a + h) - fn(a - h)) / (2 * h));
  }
  if (kind === "area") {
    const h = (b - a) / 1000;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < 1000; i++) sum += (i % 2 ? 4 : 2) * fn(a + i * h);
    return check((sum * h) / 3);
  }
  let fa = fn(a),
    fb = fn(b);
  if (!fa) return a;
  if (!fb) return b;
  if (Math.sign(fa) === Math.sign(fb)) throw Error("bracket");
  for (let i = 0; i < 80; i++) {
    const mid = (a + b) / 2,
      y = fn(mid);
    if (y === 0) return mid;
    if (Math.sign(y) === Math.sign(fa)) a = mid;
    else b = mid;
  }
  if (Math.abs(fn(a)) > 1e-7) throw Error("bracket");
  return a;
}

export function stats(text) {
  const values = text
    .trim()
    .split(/[\s,;،]+/)
    .filter(Boolean)
    .map(Number)
    .sort((a, b) => a - b);
  const n = values.length;
  if (!n || !values.every(Number.isFinite)) throw Error("syntax");
  const sum = check(values.reduce((a, b) => a + b, 0)),
    mean = sum / n;
  const median =
    values.length % 2
      ? values[(n - 1) / 2]
      : values[n / 2 - 1] / 2 + values[n / 2] / 2;
  const deviation = check(
    Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / n),
  );
  return {
    n,
    sum,
    mean,
    median,
    deviation,
    min: values[0],
    max: values[n - 1],
  };
}
export function quadratic(a, b, c) {
  if (!a || ![a, b, c].every(Number.isFinite)) throw Error("syntax");
  const d = check(b * b - 4 * a * c);
  if (d < 0) {
    const real = fmt(-b / (2 * a)),
      imag = fmt(Math.sqrt(-d) / Math.abs(2 * a));
    return [real + " + " + imag + "i", real + " − " + imag + "i"];
  }
  const q = -0.5 * (b + (b < 0 ? -1 : 1) * Math.sqrt(d));
  return [check(q / a), check(q ? c / q : 0)].map(fmt);
}
