import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { useLang } from "@/context/language";

export const CTA = () => {
  const { t } = useLang();

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: "#07041a" }}>
      {/* Purple glow blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(167,139,250,0.3), transparent)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 rounded-full font-mono text-xs tracking-widest uppercase"
            style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)", color: "rgba(196,181,253,0.9)" }}>
            {t("Get In Touch", "تواصل معي")}
          </div>

          <h2
            className="tracking-tight mb-6 leading-[1.08]"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 200,
              color: "rgba(255,255,255,0.95)",
              textShadow: "0 0 60px rgba(167,139,250,0.35)",
            }}
          >
            {t("Let's build\nsomething.", "لنبنِ\nشيئاً معاً.")}
          </h2>

          <p className="font-light mb-12 leading-relaxed"
            style={{ color: "rgba(196,181,253,0.6)", fontSize: "1.1rem" }}>
            {t(
              "Have a project, an idea, or just want to say hi? I'm always open to new collaborations and challenges.",
              "لديك مشروع أو فكرة أو تريد فقط أن تقول مرحباً؟ أنا دائماً منفتح على تعاونات وتحديات جديدة."
            )}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.a
              href="https://wa.me/966598116198"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, boxShadow: "0 8px 40px rgba(74,222,128,0.2)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-light text-lg"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(74,222,128,0.3)",
                color: "rgba(255,255,255,0.88)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              <MessageCircle className="w-5 h-5" style={{ color: "#4ade80" }} />
              {t("WhatsApp · 0598116198", "واتساب · 0598116198")}
            </motion.a>

            <motion.a
              href="mailto:faisal@alhathals.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-light text-lg"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(196,181,253,0.7)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <Mail className="w-5 h-5" />
              faisal@alhathals.com
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
