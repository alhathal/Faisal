import { motion } from "framer-motion";
import { useLang } from "@/context/language";

export const Stats = () => {
  const { t } = useLang();

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(167,139,250,0.25), transparent)" }} />
      <div className="container mx-auto px-5 sm:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 mb-5 rounded-full font-mono text-xs tracking-widest uppercase"
            style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}>
            {t("About", "عني")}
          </div>
          <h2 className="tracking-tight mb-5 leading-snug"
            style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 200, color: "#1a1a2e" }}>
            {t("Building real things,\nat 15.", "أبني أشياء حقيقية،\nفي سن الخامسة عشرة.")}
          </h2>
          <div className="space-y-3" style={{ color: "rgba(0,0,0,0.5)", fontWeight: 300, lineHeight: 1.75, fontSize: "1rem" }}>
            <p>
              {t(
                "I'm Faisal Alhathal (فيصل فواز الهذال), a 15-year-old developer and designer from Riyadh, Saudi Arabia.",
                "أنا فيصل فواز الهذال، مطوّر ومصمم عمره 15 عاماً من الرياض، المملكة العربية السعودية."
              )}
            </p>
            <p>
              {t(
                "I build across the full stack — from pixel-perfect iOS and Android apps to complex distributed backend systems. I care about craft, performance, and shipping things that actually work.",
                "أبني عبر المكدس الكامل — من تطبيقات iOS وأندرويد دقيقة الصنع إلى أنظمة خلفية موزعة ومعقدة. أهتم بالحرفية والأداء وشحن أشياء تعمل فعلاً."
              )}
            </p>
            <p>
              {t(
                "Currently in high school in Riyadh. Fluent in English and Arabic.",
                "حالياً في المرحلة الثانوية في الرياض. أتحدث العربية والإنجليزية بطلاقة."
              )}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
