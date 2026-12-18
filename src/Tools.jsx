import React, { useState } from "react";
import { stats, quadratic, fmt, compile } from "./math";
import { useCalc, useText } from "./state";

export default function Tools() {
  const t = useText();
  const { curves, angle, ans, memory } = useCalc();
  const [mode, select] = useState("quad"),
    [data, change] = useState("2 4 6 8");
  const [fields, update] = useState({
    a: "1",
    b: "-5",
    c: "6",
    start: "-5",
    step: "1",
  });
  const [expr, edit] = useState(curves[0] || "x^2");
  function field(name) {
    return (
      <label key={name}>
        {t(name)}
        <input
          type="number"
          step="any"
          value={fields[name]}
          onChange={(e) => update({ ...fields, [name]: e.target.value })}
        />
      </label>
    );
  }
  function results() {
    try {
      const read = (k) => (fields[k] === "" ? NaN : Number(fields[k]));
      if (mode === "stats")
        return Object.entries(stats(data)).map(([k, v]) => (
          <p className="row" key={k}>
            {t(k)} <b dir="ltr">{fmt(v)}</b>
          </p>
        ));
      if (mode === "quad")
        return quadratic(read("a"), read("b"), read("c")).map((v, i) => (
          <p dir="ltr" key={i}>
            x{i + 1} = {v}
          </p>
        ));
      const fn = compile(expr, angle, ans, memory);
      if (!read("step") || !Number.isFinite(read("start")))
        throw Error("syntax");
      return (
        <table dir="ltr">
          <thead>
            <tr>
              <th>x</th>
              <th>f(x)</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 11 }, (_, i) => {
              const x = read("start") + read("step") * i;
              let y;
              try {
                y = fn(x);
              } catch {
                y = NaN;
              }
              return (
                <tr key={i}>
                  <td>{fmt(x)}</td>
                  <td>{fmt(y)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    } catch (e) {
      return <p>{t(e.message)}</p>;
    }
  }
  return (
    <div className="tools">
      <select
        aria-label={t("tools")}
        value={mode}
        onChange={(e) => select(e.target.value)}
      >
        {["quad", "stats", "table"].map((k) => (
          <option value={k} key={k}>
            {t(k)}
          </option>
        ))}
      </select>
      {mode === "quad" ? (
        <>
          <p dir="ltr">ax² + bx + c = 0 · a ≠ 0</p>
          <div className="row" dir="ltr">
            {["a", "b", "c"].map(field)}
          </div>
        </>
      ) : mode === "stats" ? (
        <label>
          {t("data")}
          <input
            dir="ltr"
            maxLength={5000}
            value={data}
            onChange={(e) => change(e.target.value)}
          />
        </label>
      ) : (
        <>
          <label>
            f(x)
            <input
              dir="ltr"
              maxLength={300}
              value={expr}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          <div className="row">{["start", "step"].map(field)}</div>
        </>
      )}
      {results()}
    </div>
  );
}
