import React, { useRef, useState } from "react";
import {
  Calculator,
  Delete,
  ChartSpline,
  Copy,
  Check,
  ChevronDown,
} from "lucide-react";
import { set, useCalc, useText } from "./state";
import { compile, fmt } from "./math";

const primary = [
  "sin",
  "cos",
  "tan",
  "ln",
  "log",
  "√",
  "x²",
  "xʸ",
  "(",
  ")",
  "π",
  "e",
  "x",
  "!",
  "%",
];
const extra = [
  "asin",
  "acos",
  "atan",
  "exp",
  "log2",
  "sinh",
  "cosh",
  "tanh",
  "abs",
  "cbrt",
  "ncr",
  "npr",
  "mod",
  "floor",
  ",",
];
const pad = [
  "AC",
  "⌫",
  "±",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "−",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "Ans",
  "=",
];
const inserts = { "√": "sqrt(", "x²": "^2", xʸ: "^" };
export default function Keypad() {
  const t = useText(),
    input = useRef();
  const {
    expr = "",
    ans,
    memory,
    angle,
    history,
    done,
    curves,
    hidden,
  } = useCalc();
  const [more, flip] = useState(false),
    [msg, notify] = useState(""),
    [copied, copy] = useState(false);
  let value, error, variable;
  try {
    const fn = compile(expr || "0", angle, ans, memory);
    variable = fn.usesX;
    if (!variable) value = fn();
  } catch (e) {
    error = e.message;
  }
  function edit(expr) {
    set({ expr, done: false });
    notify("");
  }
  function press(k) {
    notify("");
    if (k === "AC") return edit("");
    if (k === "MC") return set({ memory: 0 });
    if (["=", "MS", "M+", "M−", "plot"].includes(k)) {
      if (error) return notify(error);
      if (k === "plot" || variable) {
        if (!expr) return notify("syntax");
        const next = [...curves];
        let i = next.indexOf(expr);
        if (i < 0) {
          i = next.findIndex((v) => !v);
          if (i < 0) i = next.length;
          if (i >= 6) return notify("limit");
          next[i] = expr;
        }
        return set({
          curves: next,
          hidden: hidden.filter((h) => h !== i),
          tab: "graph",
        });
      }
      if (k !== "=") {
        const m = k === "MS" ? value : memory + (k === "M+" ? value : -value);
        return Number.isFinite(m) ? set({ memory: m }) : notify("domain");
      }
      if (expr && !done)
        set({
          history: [{ expr, result: value, angle }, ...history].slice(0, 50),
          ans: value,
          expr: String(value),
          done: true,
        });
      return;
    }
    if (k === "±") return edit(expr ? "-(" + expr + ")" : "-");
    const field = input.current;
    let a = done ? expr.length : field.selectionStart,
      b = done ? expr.length : field.selectionEnd;
    const str =
      k === "MR"
        ? "(" + memory + ")"
        : k === "⌫"
          ? ""
          : (inserts[k] ?? (/^[a-z]{2,}/.test(k) ? k + "(" : k));
    if (done && !["+", "−", "×", "÷", "xʸ", "x²", "!", "%", "⌫"].includes(k)) {
      a = 0;
      b = expr.length;
    }
    if (k === "⌫" && a === b) a = Math.max(0, a - 1);
    const next = expr.slice(0, a) + str + expr.slice(b);
    if (next.length > 300) return;
    edit(next);
    requestAnimationFrame(() => {
      field.setSelectionRange(a + str.length, a + str.length);
      field.scrollLeft = field.scrollWidth;
    });
  }
  const key = (k) => (
    <button
      key={k}
      className={
        k === "="
          ? "pink"
          : k === "AC"
            ? "clear"
            : ["÷", "×", "−", "+", "⌫", "±"].includes(k)
              ? "special"
              : ""
      }
      title={k === "⌫" ? t("back") : undefined}
      onClick={() => press(k)}
    >
      {k === "⌫" ? <Delete /> : k}
    </button>
  );
  return (
    <section className="card keypad">
      <div className="row">
        <h2>
          <Calculator />
          {t("calc")}
        </h2>
        <div className="switch" dir="ltr" aria-label={t("angle")}>
          {["RAD", "DEG"].map((a) => (
            <button
              key={a}
              className={a === angle ? "active" : ""}
              onClick={() => set({ angle: a })}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
      <div className="screen">
        <input
          dir="ltr"
          autoComplete="off"
          spellCheck="false"
          aria-label={t("formula")}
          ref={input}
          value={expr}
          maxLength={300}
          placeholder="0"
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "=") {
              e.preventDefault();
              press("=");
            }
            if (e.key === "Escape") edit("");
          }}
        />
        <div dir="ltr" className="row">
          <button
            title={t(copied ? "copied" : "copy")}
            disabled={value === undefined}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(fmt(value));
                copy(true);
                setTimeout(() => copy(false), 1200);
              } catch {
                input.current.select();
              }
            }}
          >
            {copied ? <Check /> : <Copy />}
          </button>
          <output aria-live="polite">
            {msg || error ? (
              <small>{t(msg || error)}</small>
            ) : variable ? (
              "f(x)"
            ) : (
              fmt(value)
            )}
          </output>
        </div>
      </div>
      <div className="memory" dir="ltr">
        {["MC", "MR", "MS", "M+", "M−"].map(key)}
        <button aria-expanded={more} onClick={() => flip(!more)}>
          {more ? "1st" : "2nd"}
          <ChevronDown size={14} />
        </button>
      </div>
      {memory !== 0 && <small dir="ltr">M = {fmt(memory)}</small>}
      <div className="scientific" dir="ltr">
        {(more ? extra : primary).map(key)}
      </div>
      <div className="pad" dir="ltr">
        {pad.map(key)}
      </div>
      <button className="plot" onClick={() => press("plot")}>
        <ChartSpline />
        {t("plot")} f(x)
      </button>
    </section>
  );
}
