import React, { useEffect, useMemo, useState, useRef, useContext } from "react";
import {
  ChartSpline,
  Plus,
  Minus,
  House,
  Eye,
  EyeOff,
  X,
  ImageDown,
  Maximize2,
  Minimize2,
  Activity,
} from "lucide-react";
import { useText, useCalc, set, ThemeContext } from "./state";
import { compile, analyze, fmt } from "./math";
import { draw, colors, sample } from "./draw";

export default function Graph() {
  const { curves, hidden, view, angle, ans, memory } = useCalc();
  const t = useText(),
    { theme } = useContext(ThemeContext);
  const [trace, mark] = useState(null),
    [big, expand] = useState(false),
    [tools, open] = useState(false);
  const [idx, choose] = useState(0),
    [kind, method] = useState("value"),
    [a, start] = useState("0"),
    [b, end] = useState("2"),
    [result, answer] = useState(null);
  const ref = useRef(),
    drag = useRef();
  const functions = useMemo(
    () =>
      curves.map((v) => {
        try {
          return compile(v, angle, ans, memory);
        } catch {
          return null;
        }
      }),
    [curves, angle, ans, memory],
  );
  useEffect(() => {
    const c = ref.current;
    const paint = () =>
      draw(
        c,
        functions.map((fn, i) => (hidden.includes(i) ? null : fn)),
        view,
        theme === "plum",
        trace,
      );
    const observer = new ResizeObserver(paint);
    observer.observe(c);
    paint();
    return () => observer.disconnect();
  }, [functions, hidden, view, theme, trace]);
  useEffect(() => answer(null), [functions, idx, a, b, kind]);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") expand(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const zoom = (k) =>
    set({
      view: [view[0], view[1], Math.max(0.0001, Math.min(1e5, view[2] * k))],
    });
  function move(e) {
    const p = drag.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (Math.hypot(dx, dy) > 3) p.moved = true;
    if (p.moved) {
      const [x, y, w] = p.view,
        r = w / ref.current.clientWidth;
      set({ view: [x - dx * r, y + dy * r, w] });
    }
  }
  function release(e) {
    if (drag.current?.id !== e.pointerId) return;
    if (!drag.current.moved) {
      const r = ref.current.getBoundingClientRect();
      mark(view[0] + ((e.clientX - r.left) / r.width - 0.5) * view[2]);
    }
    drag.current = null;
  }
  function remove(i) {
    choose(0);
    set({
      curves: curves.length === 1 ? [""] : curves.filter((_, j) => j !== i),
      hidden: hidden.filter((j) => i !== j).map((j) => (j > i ? j - 1 : j)),
    });
  }
  function calculate(e) {
    e.preventDefault();
    try {
      if (
        !functions[idx] ||
        !a.trim() ||
        (["area", "root"].includes(kind) && !b.trim())
      )
        throw Error("syntax");
      const v = analyze(functions[idx], Number(a), Number(b), kind);
      answer({ v });
      mark(kind === "root" ? v : Number(a));
    } catch (err) {
      answer({ error: err.message });
    }
  }
  return (
    <section className={"card graphcard " + (big ? "expanded" : "")}>
      <div className="row">
        <h2>
          <ChartSpline />
          {t("graph")}
        </h2>
        <div className="actions">
          <button
            title={t("export")}
            onClick={() => {
              const link = document.createElement("a");
              link.download = "lulu.png";
              link.href = ref.current.toDataURL();
              link.click();
            }}
          >
            <ImageDown />
          </button>
          <button
            title={t(big ? "close" : "expand")}
            onClick={() => expand(!big)}
          >
            {big ? <Minimize2 /> : <Maximize2 />}
          </button>
        </div>
      </div>
      <div className="chart" dir="ltr">
        <canvas
          ref={ref}
          aria-label={t("graph")}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
              view,
            };
          }}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={() => (drag.current = null)}
        />
        <aside>
          <button title={t("in")} onClick={() => zoom(0.65)}>
            <Plus />
          </button>
          <button title={t("out")} onClick={() => zoom(1 / 0.65)}>
            <Minus />
          </button>
          <button
            title={t("reset")}
            onClick={() => {
              mark(null);
              set({ view: [0, 0, 12] });
            }}
          >
            <House />
          </button>
        </aside>
      </div>
      {trace === null ? (
        <small className="hint">{t("trace")}</small>
      ) : (
        <div dir="ltr" className="trace">
          x = {fmt(trace)}{" "}
          {functions.map(
            (fn, i) =>
              fn &&
              !hidden.includes(i) && (
                <b key={i} style={{ color: colors[i] }}>
                  y = {fmt(sample(fn, trace))}
                </b>
              ),
          )}
          <button onClick={() => mark(null)} title={t("close")}>
            <X />
          </button>
        </div>
      )}
      {curves.map((v, i) => (
        <div
          className="curve"
          dir="ltr"
          key={i}
          style={{ "--curve": colors[i] }}
        >
          <button
            title={t("visible")}
            onClick={() =>
              set({
                hidden: hidden.includes(i)
                  ? hidden.filter((j) => j !== i)
                  : [...hidden, i],
              })
            }
          >
            {hidden.includes(i) ? <EyeOff /> : <Eye />}
          </button>
          <b>y =</b>
          <input
            spellCheck="false"
            aria-label={t("function") + " " + (i + 1)}
            aria-invalid={!!v && !functions[i]}
            title={v && !functions[i] ? t("syntax") : ""}
            value={v}
            maxLength={300}
            placeholder="x^2"
            onChange={(e) =>
              set({
                curves: curves.map((s, j) => (j === i ? e.target.value : s)),
              })
            }
          />
          <button title={t("remove")} onClick={() => remove(i)}>
            <X />
          </button>
        </div>
      ))}
      <div className="row bottom">
        <button
          disabled={curves.length >= 6}
          onClick={() => set({ curves: [...curves, ""] })}
        >
          <Plus />
          {t("add")}
        </button>
        <button aria-expanded={tools} onClick={() => open(!tools)}>
          <Activity />
          {t("analysis")}
        </button>
      </div>
      {tools && (
        <form onSubmit={calculate}>
          <select
            aria-label={t("function")}
            value={idx}
            onChange={(e) => choose(+e.target.value)}
          >
            {curves.map((v, i) => (
              <option value={i} key={i}>
                {i + 1}. {v}
              </option>
            ))}
          </select>
          <select
            aria-label={t("analysis")}
            value={kind}
            onChange={(e) => method(e.target.value)}
          >
            {["value", "slope", "area", "root"].map((k) => (
              <option value={k} key={k}>
                {t(k)}
              </option>
            ))}
          </select>
          <label>
            x₁
            <input
              required
              type="number"
              step="any"
              value={a}
              onChange={(e) => start(e.target.value)}
            />
          </label>
          {["root", "area"].includes(kind) && (
            <label>
              x₂
              <input
                required
                type="number"
                step="any"
                value={b}
                onChange={(e) => end(e.target.value)}
              />
            </label>
          )}
          <button className="pink">{t("compute")}</button>
          <output>
            {result?.error
              ? t(result.error)
              : result
                ? "≈ " + fmt(result.v)
                : t("approx")}
          </output>
        </form>
      )}
    </section>
  );
}
