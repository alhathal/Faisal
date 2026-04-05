import { motion } from "framer-motion";
import { useLang } from "@/context/language";
import { Code2, Globe, Smartphone } from "lucide-react";

export const Testimonials = () => {
  const { t } = useLang();

  const facts = [
    {
      icon: Globe,
      stat: t("Web & Mobile", "ويب وموبايل"),
      desc: t("Full-stack web applications and native mobile apps, built with modern tools and clean architecture.", "تطبيقات ويب متكاملة وتطبيقات موبايل أصيلة، مبنية بأدوات حديثة وبنية نظيفة."),
    },
    {
      icon: Code2,
      stat: t("4+ Platforms", "4+ منصات"),
      desc: t("Shipping across Web, iOS, Android, and backend systems — across multiple industries and use cases.", "الشحن عبر الويب وiOS وأندرويد والأنظمة الخلفية — عبر صناعات وحالات استخدام متعددة."),
    },
    {
      icon: Smartphone,
      stat: t("Real Users", "مستخدمون حقيقيون"),
      desc: t("Projects built for actual production use — not just demos. Real apps, real scale, real feedback.", "مشاريع مبنية للاستخدام الإنتاجي الفعلي — ليس مجرد عروض توضيحية. تطبيقات حقيقية، توسع حقيقي."),
    },
  ];

  return (
    <section className="py-16 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f8f5ff 0%, #ffffff 100%)" }}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full font-mono text-xs tracking-widest uppercase"
            style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}>
            {t("What I Do", "ماذا أفعل")}
          </div>
          <h2 className="tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 200, color: "#1a1a2e" }}>
            {t("I build across\nevery platform.", "أبني عبر\nكل منصة.")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {facts.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: "spring" }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(167,139,250,0.12)",
                boxShadow: "0 4px 24px rgba(167,139,250,0.06)",
              }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)" }}>
                <f.icon className="w-5 h-5" style={{ color: "#7c3aed" }} />
              </div>
              <div className="text-2xl font-light mb-3" style={{ color: "#1a1a2e", fontWeight: 300 }}>{f.stat}</div>
              <p className="font-light leading-relaxed" style={{ color: "rgba(0,0,0,0.45)", fontSize: "0.95rem" }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
