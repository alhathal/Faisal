import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "ar";

interface LangCtx {
  lang: Lang;
  toggle: () => void;
  t: (en: string, ar: string) => string;
  isAr: boolean;
}

const LanguageContext = createContext<LangCtx>({
  lang: "en",
  toggle: () => {},
  t: (en) => en,
  isAr: false,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");
  const toggle = () => setLang((l) => (l === "en" ? "ar" : "en"));
  const t = (en: string, ar: string) => (lang === "ar" ? ar : en);
  const isAr = lang === "ar";

  return (
    <LanguageContext.Provider value={{ lang, toggle, t, isAr }}>
      <div
        dir={isAr ? "rtl" : "ltr"}
        style={isAr ? { fontFamily: "'Cairo', system-ui, sans-serif" } : {}}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
