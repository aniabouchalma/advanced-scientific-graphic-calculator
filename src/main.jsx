import Tools from "./Tools";
import React, { useContext, useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  History,
  Sigma,
  Sun,
  Moon,
  Download,
  Globe2,
  BookOpen,
  X,
  Calculator,
  ChartSpline,
} from "lucide-react";
import {
  Preferences,
  ThemeContext,
  LanguageContext,
  useCalc,
  set,
} from "./state";
import Keypad from "./Keypad";
import Graph from "./Graph";
import { fmt } from "./math";
import "./style.css";

let promptEvent;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  promptEvent = e;
});
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js");

function App() {
  const { theme, toggle } = useContext(ThemeContext);
  const { lang, change, t } = useContext(LanguageContext);
  const { history, tab = "calc" } = useCalc();
  const dialog = useRef();
  const [modal, show] = useState("");
  const [online, status] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => status(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  function open(name) {
    show(name);
    dialog.current.showModal();
  }
  return (
    <>
      <header>
        <div className="brand">
          <img src="./lulu.svg" alt="" />
          Lulu<span>Calc</span>
        </div>
        <nav>
          {!online && <small>{t("offline")}</small>}
          <button title={t("tools")} onClick={() => open("tools")}>
            <Sigma />
          </button>
          <button title={t("history")} onClick={() => open("history")}>
            <History />
            <span>{t("history")}</span>
          </button>
          <button title={t("help")} onClick={() => open("help")}>
            <BookOpen />
          </button>
          <label>
            <Globe2 />
            {lang.toUpperCase()}
            <select
              aria-label={t("language")}
              value={lang}
              onChange={(e) => change(e.target.value)}
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
            </select>
          </label>
          <button title={t("theme")} onClick={toggle}>
            {theme === "rose" ? <Moon /> : <Sun />}
          </button>
          <button
            className="pink"
            title={t("install")}
            onClick={async () => {
              if (!promptEvent) return open("install");
              const e = promptEvent;
              promptEvent = null;
              await e.prompt();
            }}
          >
            <Download />
            <span>{t("install")}</span>
          </button>
        </nav>
      </header>
      <div className="tabs">
        {["calc", "graph"].map((k) => (
          <button
            key={k}
            className={tab === k ? "active" : ""}
            onClick={() => set({ tab: k })}
          >
            {k === "calc" ? <Calculator /> : <ChartSpline />}
            {t(k)}
          </button>
        ))}
      </div>
      <main className={tab}>
        <Keypad />
        <Graph />
      </main>
      <dialog ref={dialog}>
        <div className="row">
          <h2>{t(modal)}</h2>
          <button title={t("close")} onClick={() => dialog.current.close()}>
            <X />
          </button>
        </div>
        {modal === "tools" ? (
          <Tools />
        ) : modal === "history" ? (
          history.length ? (
            <>
              {history.map(({ expr, result, angle }, i) => (
                <button
                  dir="ltr"
                  className="record"
                  key={i}
                  onClick={() => {
                    set({ expr, angle, tab: "calc", done: false });
                    dialog.current.close();
                  }}
                >
                  {expr} = {fmt(result)} <small>{angle}</small>
                </button>
              ))}
              <button onClick={() => set({ history: [] })}>{t("clear")}</button>
            </>
          ) : (
            <p>{t("empty")}</p>
          )
        ) : modal === "install" ? (
          <p>{t("guide")}</p>
        ) : (
          <>
            <p>{t("tips")}</p>
            <p>{t("mem")}</p>
            <code dir="ltr">
              sin(π/2) · sqrt(25) · ncr(5,2) · mod(7,3) · hypot(3,4) · min(1,2)
              · max(1,2)
            </code>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <Preferences>
    <App />
  </Preferences>,
);
