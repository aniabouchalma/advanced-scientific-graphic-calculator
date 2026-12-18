import React, { createContext, useContext, useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { words } from "./words";

const defaults = {
  theme: "rose",
  lang: ["fr", "ar"].includes(navigator.language.slice(0, 2))
    ? navigator.language.slice(0, 2)
    : "en",
  angle: "RAD",
  memory: 0,
  ans: 0,
  history: [],
  curves: ["sin(x)", "cos(x)"],
  hidden: [],
  view: [0, 0, 12],
};
export const useCalc = create(
  persist(() => defaults, {
    name: "lulu-v1",
    partialize: (s) =>
      Object.fromEntries(Object.entries(s).filter(([k]) => k in defaults)),
  }),
);
export const set = useCalc.setState;
export const ThemeContext = createContext(null);
export const LanguageContext = createContext(null);
export const useText = () => useContext(LanguageContext).t;
export function Preferences({ children }) {
  const theme = useCalc((s) => s.theme),
    lang = useCalc((s) => s.lang);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = "Lulu • " + words.calc[lang];
  }, [theme, lang]);
  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggle: () => set({ theme: theme === "rose" ? "plum" : "rose" }),
      }}
    >
      <LanguageContext.Provider
        value={{
          lang,
          change: (lang) => set({ lang }),
          t: (key) => words[key]?.[lang] ?? key,
        }}
      >
        {children}
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}
