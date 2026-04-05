import { motion } from "framer-motion";
import { useLang } from "@/context/language";

export const LangToggle = () => {
  const { lang, toggle } = useLang();

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full font-mono text-sm font-light tracking-wider"
      style={{
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.3)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)",
        color: "rgba(255,255,255,0.85)",
      }}
    >
      <span className={lang === "en" ? "opacity-100" : "opacity-40"}>EN</span>
      <span style={{ color: "rgba(167,139,250,0.7)" }}>·</span>
      <span className={lang === "ar" ? "opacity-100" : "opacity-40"} style={{ fontFamily: "system-ui" }}>ع</span>
    </motion.button>
  );
};
