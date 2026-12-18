import test from "node:test";
import assert from "node:assert/strict";
import { compile, analyze, stats, quadratic } from "../src/math.js";
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-8, x + " ≠ " + y);
test("precedence, signs and implicit multiplication", () => {
  for (const [expr, v] of [
    ["-2^2", -4],
    ["2^-3", 0.125],
    ["2^3^2", 512],
    ["2(3+4)", 14],
    ["٢٫٥×٤", 10],
    ["2π", 2 * Math.PI],
    ["2x^2", 18],
    ["3!+50%", 6.5],
    ["1.2e-3", 0.0012],
  ])
    near(compile(expr)(3), v);
});
test("angles, memory and scientific functions", () => {
  near(compile("asin(0.5)+sin(30)", "DEG")(), 30.5);
  near(compile("cos(pi)+ans+m", "RAD", 2, 4)(), 5);
  near(compile("ncr(5,2)+npr(5,2)+log2(8)+mod(7,3)")(), 34);
  near(compile("sqrt(9)+cbrt(-8)+ln(e)+log(100)")(), 4);
});
test("invalid input, poles and overflow", () => {
  for (const expr of [
    "",
    "1+",
    "2.1.2",
    "foo(1)",
    "constructor(2)",
    "x=2",
    "1/0",
    "sqrt(-4)",
    "tan(pi/2)",
    "171!",
    "(-1)!",
    "sin(0,1)",
    "log(0)",
    "x".repeat(301),
  ])
    assert.throws(() => compile(expr)());
});
test("numerical analysis", () => {
  const f = compile("x^2-2");
  near(analyze(f, 0, 2, "root"), Math.SQRT2);
  near(analyze(f, 3, 0, "slope"), 6);
  near(analyze(compile("sin(x)"), 0, Math.PI, "area"), 2);
  assert.throws(() => analyze(f, 2, 4, "root"));
  assert.throws(() => analyze(compile("1/x"), -1, 1, "root"));
});
test("statistics and real and complex roots", () => {
  assert.deepEqual(quadratic(1, -5, 6), ["3", "2"]);
  assert.deepEqual(quadratic(1, 0, 1), ["0 + 1i", "0 − 1i"]);
  assert.throws(() => quadratic(0, 1, 2));
  const data = stats("4 1 3 2");
  near(data.median, 2.5);
  near(data.deviation, Math.sqrt(1.25));
  assert.throws(() => stats(""));
});
