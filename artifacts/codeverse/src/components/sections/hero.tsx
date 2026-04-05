import { motion } from "framer-motion";
import { LiquidGradient } from "@/components/ui/liquid-gradient";
import { useLang } from "@/context/language";
import { MessageCircle, Mail, ChevronDown } from "lucide-react";

const floaters = [
  { text: "=>", left: "8%",  top: "18%", delay: 0 },
  { text: "{}", left: "82%", top: "12%", delay: 1 },
  { text: "[]", left: "76%", top: "72%", delay: 2 },
  { text: ";",  left: "14%", top: "78%", delay: 0.5 },
  { text: "async", left: "18%", top: "50%", delay: 1.5 },
  { text: "await", left: "87%", top: "44%", delay: 2.5 },
];

export const Hero = () => {
  const { t, isAr } = useLang();

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <LiquidGradient />

      {/* Floating syntax decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {floaters.map((item, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-4xl font-extralight"
            style={{ left: item.left, top: item.top, color: "rgba(255,255,255,0.15)" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: [0, 0.5, 0], y: -120 }}
            transition={{ duration: 6, delay: item.delay, repeat: Infinity, ease: "linear" }}
          >
            {item.text}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-20 mx-auto px-6 flex flex-col items-center text-center max-w-5xl">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          <img
            src="/logo.png"
            alt="Faisal Alhathal"
            className="h-16 w-auto"
            style={{ filter: "drop-shadow(0 0 20px rgba(167,139,250,0.5)) brightness(1.05)" }}
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="leading-[1.08] tracking-tight mb-4"
          style={{
            fontSize: "clamp(2.5rem, 9vw, 7.5rem)",
            fontWeight: 200,
            color: "rgba(255,255,255,0.97)",
            textShadow: "0 0 60px rgba(167,139,250,0.35), 0 2px 40px rgba(0,0,0,0.15)",
          }}
        >
          {isAr ? (
            <>
              مرحباً،&nbsp;
              <span style={{
                background: "linear-gradient(135deg, #fff 0%, #e9d5ff 40%, #c4b5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 300,
              }}>
                أنا فيصل
              </span>
            </>
          ) : (
            <>
              Hi, I'm{" "}
              <span style={{
                background: "linear-gradient(135deg, #fff 0%, #e9d5ff 40%, #c4b5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontWeight: 300,
              }}>
                Faisal.
              </span>
            </>
          )}
        </motion.h1>

        {/* Arabic full name */}
        {isAr && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-light mb-2"
            style={{ color: "rgba(196,181,253,0.8)", fontSize: "clamp(1rem, 2vw, 1.3rem)", fontFamily: "system-ui" }}
          >
            فيصل فواز الهذال
          </motion.p>
        )}

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-light leading-relaxed mb-3 max-w-2xl px-2"
          style={{
            fontSize: "clamp(0.95rem, 2.2vw, 1.25rem)",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          {t(
            "15 y/o developer & designer from Riyadh, Saudi Arabia.",
            "مطوّر ومصمم من الرياض، المملكة العربية السعودية، عمره 15 عاماً."
          )}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-light mb-10"
          style={{
            fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
            color: "rgba(196,181,253,0.6)",
            letterSpacing: "0.08em",
          }}
        >
          {t("Fluent in English & Arabic · High School · Riyadh", "متحدث بالعربية والإنجليزية · طالب ثانوية · الرياض")}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          {/* WhatsApp button */}
          <motion.a
            href="https://wa.me/966598116198"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-light text-base"
            style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.3)",
              color: "rgba(255,255,255,0.88)",
            }}
          >
            <MessageCircle className="w-4 h-4" style={{ color: "#4ade80" }} />
            {t("WhatsApp", "واتساب")}
          </motion.a>

          {/* Email button */}
          <motion.a
            href="mailto:faisal@alhathals.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-light text-base"
            style={{
              background: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.18)",
              color: "rgba(255,255,255,0.65)",
            }}
          >
            <Mail className="w-4 h-4" />
            {t("Email Me", "راسلني")}
          </motion.a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>

      {/* Fade to white */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }}
      />
    </section>
  );
};
