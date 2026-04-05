import { motion } from "framer-motion";
import { useLang } from "@/context/language";

export const HowItWorks = () => {
  const { t } = useLang();

  const steps = [
    {
      num: "01",
      title: t("Define", "التعريف"),
      desc: t(
        "We start with a clear picture of what you need — scope, platform, timeline. No fluff.",
        "نبدأ بصورة واضحة عما تحتاجه — النطاق والمنصة والجدول الزمني. بدون تعقيد."
      ),
    },
    {
      num: "02",
      title: t("Design & Build", "التصميم والبناء"),
      desc: t(
        "I design and engineer the product — from the architecture to every interaction detail.",
        "أصمم وأهندس المنتج — من البنية إلى كل تفصيل تفاعلي."
      ),
    },
    {
      num: "03",
      title: t("Ship", "الإطلاق"),
      desc: t(
        "The finished product, delivered. Polished, tested, and ready for real users.",
        "المنتج النهائي، مُسلَّم. مُصقَّل ومُختبَر وجاهز للمستخدمين الحقيقيين."
      ),
    },
  ];

  return (
    <section className="py-32 bg-white relative">
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(167,139,250,0.3), transparent)" }} />
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full font-mono text-xs tracking-widest uppercase"
            style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}>
            {t("How I Work", "كيف أعمل")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 200, color: "#1a1a2e" }}>
            {t("Idea to product,\nfast.", "من الفكرة إلى\nالمنتج، بسرعة.")}
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute top-[4.5rem] left-[16.66%] right-[16.66%] h-px hidden md:block"
            style={{ background: "linear-gradient(to right, rgba(167,139,250,0.2), rgba(167,139,250,0.4), rgba(167,139,250,0.2))" }} />

          <div className="grid md:grid-cols-3 gap-12 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div
                  className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center font-mono text-sm font-light mb-8 relative z-10"
                  style={{
                    background: "rgba(167,139,250,0.1)",
                    border: "1px solid rgba(167,139,250,0.3)",
                    color: "#7c3aed",
                    boxShadow: "0 0 24px rgba(167,139,250,0.12)",
                  }}
                >
                  {step.num}
                </div>
                <h3 className="text-xl font-light mb-4" style={{ color: "#1a1a2e", fontWeight: 300 }}>{step.title}</h3>
                <p className="font-light leading-relaxed" style={{ color: "rgba(0,0,0,0.45)" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
