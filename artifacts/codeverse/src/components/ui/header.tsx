import { motion } from "framer-motion";
import { useLang } from "@/context/language";

export const Header = () => {
  const { lang, toggle } = useLang();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
        boxShadow: "0 1px 20px rgba(0,0,0,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
        {/* Logo — left */}
        <a href="#" className="flex items-center" style={{ background: "#ffffff" }}>
          <img
            src="/logo.png"
            alt="Faisal Alhathal"
            className="h-8 w-auto"
          />
        </a>

        {/* Language toggle — right */}
        <button
          onClick={toggle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-light transition-all duration-200 hover:bg-gray-50"
          style={{
            color: "rgba(0,0,0,0.5)",
            border: "1px solid rgba(0,0,0,0.1)",
            fontFamily: lang === "ar" ? "'Cairo', system-ui" : "inherit",
          }}
        >
          <span style={{ color: lang === "en" ? "#7c3aed" : "rgba(0,0,0,0.35)", fontWeight: lang === "en" ? 500 : 300 }}>EN</span>
          <span style={{ color: "rgba(0,0,0,0.2)" }}>·</span>
          <span style={{ color: lang === "ar" ? "#7c3aed" : "rgba(0,0,0,0.35)", fontWeight: lang === "ar" ? 500 : 300, fontFamily: "'Cairo', system-ui" }}>ع</span>
        </button>
      </div>
    </motion.header>
  );
};
