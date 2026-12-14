import { useState, useEffect, useCallback } from "react";

/* The site-wide language choice, "no" (Norwegian) or "en" (English). Works
   like useCameraTheme: every page reads and writes the same `site-lang` key,
   so a choice made on one page carries over to the others. Norwegian is the
   default for a first visit.

   It also stamps `lang` on <html>, so screen readers and hyphenation use the
   right language. */
const KEY = "site-lang";

function readLang() {
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : "no";
  } catch {
    return "no"; // storage blocked (private mode etc.) — fall back to Norwegian
  }
}

export default function useLanguage() {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* storage blocked — the choice just won't persist */
    }
    document.documentElement.lang = lang === "no" ? "nb" : "en";
  }, [lang]);

  // Keep other open tabs of the site in step.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setLang(e.newValue === "en" ? "en" : "no");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback(() => setLang((prev) => (prev === "no" ? "en" : "no")), []);
  return [lang, toggle];
}
