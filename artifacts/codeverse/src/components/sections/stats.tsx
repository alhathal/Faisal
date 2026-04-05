import { motion } from "framer-motion";
import { useLang } from "@/context/language";

export const Stats = () => {
  const { t } = useLang();

  const stats = [
    { value: "15", label: t("Years Old", "سنة من العمر") },
    { value: "3+", label: t("Years Coding", "سنوات في البرمجة") },
    { value: "10+", label: t("Big Projects", "مشروع كبير") },
    { value: "4", label: t("Platforms", "منصات") },
  ];

  const skills = [
    { cat: t("Web", "ويب"), items: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js"] },
    { cat: t("iOS", "iOS"), items: ["Swift", "SwiftUI", "Xcode", "CoreData", "CloudKit"] },
    { cat: t("Android", "أندرويد"), items: ["Kotlin", "Jetpack Compose", "Firebase", "Room"] },
    { cat: t("Systems", "الأنظمة"), items: ["Go", "Docker", "PostgreSQL", "Redis", "CI/CD"] },
  ];

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #fff 0%, #f8f5ff 100%)" }}>
      <div className="container mx-auto px-6">

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.8)", border: "1px solid rgba(167,139,250,0.12)", boxShadow: "0 2px 20px rgba(167,139,250,0.06)" }}
            >
              <div className="text-5xl font-thin mb-2" style={{ color: "#7c3aed" }}>{s.value}</div>
              <div className="text-sm font-light" style={{ color: "rgba(0,0,0,0.45)" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* About + Skills */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full font-mono text-xs tracking-widest uppercase"
              style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}>
              {t("About Me", "عني")}
            </div>
            <h2 className="tracking-tight mb-6 leading-snug"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 200, color: "#1a1a2e" }}>
              {t("Building real things,\nat 15.", "أبني أشياء حقيقية،\nفي سن الخامسة عشرة.")}
            </h2>
            <div className="space-y-4" style={{ color: "rgba(0,0,0,0.5)", fontWeight: 300, lineHeight: 1.7, fontSize: "1.05rem" }}>
              <p>
                {t(
                  "I'm Faisal Alhathal (فيصل فواز الهذال), a 15-year-old developer and designer based in Riyadh, Saudi Arabia. I've been building software seriously for over three years.",
                  "أنا فيصل فواز الهذال، مطوّر ومصمم عمره 15 عاماً من الرياض، المملكة العربية السعودية. أبني البرمجيات بجدية منذ أكثر من ثلاث سنوات."
                )}
              </p>
              <p>
                {t(
                  "I work across the full stack — from pixel-perfect iOS and Android apps to complex distributed backend systems. I care about craft, performance, and shipping things that actually work.",
                  "أعمل عبر المكدس الكامل — من تطبيقات iOS وأندرويد دقيقة الصنع إلى أنظمة خلفية موزعة ومعقدة. أهتم بالحرفية والأداء وشحن أشياء تعمل فعلاً."
                )}
              </p>
              <p>
                {t(
                  "Currently in high school in Riyadh. Fluent in English and Arabic. Always building.",
                  "حالياً في المرحلة الثانوية في الرياض. أتحدث العربية والإنجليزية بطلاقة. أبني دائماً."
                )}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full font-mono text-xs tracking-widest uppercase"
              style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}>
              {t("Skills", "المهارات")}
            </div>
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <div className="text-xs font-mono mb-2 tracking-widest uppercase" style={{ color: "#7c3aed" }}>{skill.cat}</div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, j) => (
                      <span key={j} className="text-sm font-light px-3 py-1.5 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(167,139,250,0.15)", color: "#1a1a2e", boxShadow: "0 1px 8px rgba(167,139,250,0.06)" }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
