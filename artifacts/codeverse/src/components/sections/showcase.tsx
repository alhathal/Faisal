import { motion } from "framer-motion";
import { useLang } from "@/context/language";
import { Globe, Smartphone, Server, Layers } from "lucide-react";

const projectsEn = [
  {
    icon: Globe,
    tag: "Web App",
    title: "Major Web Platform",
    description: "A full-stack platform built from the ground up — custom backend, real-time data, and a polished frontend interface.",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    icon: Smartphone,
    tag: "iOS App",
    title: "Native iOS Application",
    description: "A production iOS app with clean UI, smooth animations, and deep system integration — shipped to real users.",
    tech: ["Swift", "SwiftUI", "CoreData"],
  },
  {
    icon: Smartphone,
    tag: "Android App",
    title: "Android Application",
    description: "Cross-platform native Android app with a material design system, built for performance and accessibility.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase"],
  },
  {
    icon: Server,
    tag: "System",
    title: "Distributed Backend System",
    description: "A high-throughput backend system handling complex data flows, authentication, and API orchestration.",
    tech: ["Go", "Redis", "Docker"],
  },
  {
    icon: Layers,
    tag: "Platform",
    title: "Developer Platform",
    description: "An internal platform with a full API layer, dashboard, and tooling built to accelerate development workflows.",
    tech: ["TypeScript", "REST API", "CI/CD"],
  },
  {
    icon: Globe,
    tag: "Design System",
    title: "UI Design System",
    description: "A comprehensive component library and design system used across multiple products and teams.",
    tech: ["Figma", "React", "Storybook"],
  },
];

const projectsAr = [
  {
    icon: Globe,
    tag: "تطبيق ويب",
    title: "منصة ويب كبيرة",
    description: "منصة متكاملة بُنيت من الصفر — خادم خلفي مخصص، بيانات آنية، وواجهة أمامية متقنة.",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    icon: Smartphone,
    tag: "تطبيق iOS",
    title: "تطبيق iOS أصيل",
    description: "تطبيق iOS للإنتاج بواجهة نظيفة وحركات سلسة وتكامل عميق مع النظام — يُستخدم من قبل مستخدمين حقيقيين.",
    tech: ["Swift", "SwiftUI", "CoreData"],
  },
  {
    icon: Smartphone,
    tag: "تطبيق أندرويد",
    title: "تطبيق أندرويد",
    description: "تطبيق أندرويد أصيل متعدد الأهداف بنظام تصميم Material، مبني للأداء وسهولة الوصول.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase"],
  },
  {
    icon: Server,
    tag: "نظام",
    title: "نظام خلفي موزع",
    description: "نظام خلفي عالي الأداء يتعامل مع تدفقات البيانات المعقدة والمصادقة وتنسيق الـ API.",
    tech: ["Go", "Redis", "Docker"],
  },
  {
    icon: Layers,
    tag: "منصة",
    title: "منصة مطورين",
    description: "منصة داخلية بطبقة API كاملة، لوحة تحكم، وأدوات لتسريع سير عمل التطوير.",
    tech: ["TypeScript", "REST API", "CI/CD"],
  },
  {
    icon: Globe,
    tag: "نظام تصميم",
    title: "نظام تصميم UI",
    description: "مكتبة مكونات شاملة ونظام تصميم يُستخدم عبر منتجات وفرق متعددة.",
    tech: ["Figma", "React", "Storybook"],
  },
];

export const Showcase = () => {
  const { t, isAr } = useLang();
  const projects = isAr ? projectsAr : projectsEn;

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(167,139,250,0.3), transparent)" }} />
        <div className="absolute right-0 top-1/3 w-[35%] h-[50%] rounded-full" style={{ background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full font-mono text-xs tracking-widest uppercase"
            style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#7c3aed" }}
          >
            {t("Selected Work", "أعمال مختارة")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 200, color: "#1a1a2e" }}
          >
            {t("Big things I've built", "أشياء كبيرة بنيتها")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-light leading-relaxed"
            style={{ color: "rgba(0,0,0,0.45)", fontSize: "1.1rem" }}
          >
            {t(
              "From mobile apps to full distributed systems — these are projects that ship, scale, and matter.",
              "من التطبيقات المحمولة إلى الأنظمة الموزعة الكاملة — مشاريع تُشحن وتتوسع وتحدث فرقاً."
            )}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 90, damping: 18 }}
              whileHover={{ y: -5 }}
              className="group relative p-7 rounded-2xl border transition-all duration-400 overflow-hidden"
              style={{
                background: "#ffffff",
                borderColor: "rgba(0,0,0,0.07)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: "linear-gradient(135deg, rgba(167,139,250,0.04) 0%, transparent 100%)", border: "1px solid rgba(167,139,250,0.2)" }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.2)" }}>
                    <project.icon className="w-5 h-5" style={{ color: "#7c3aed" }} />
                  </div>
                  <span className="text-xs font-mono font-light px-3 py-1 rounded-full"
                    style={{ background: "rgba(167,139,250,0.08)", color: "#7c3aed", border: "1px solid rgba(167,139,250,0.15)" }}>
                    {project.tag}
                  </span>
                </div>
                <h3 className="font-light text-lg mb-2" style={{ color: "#1a1a2e", fontWeight: 300 }}>{project.title}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(0,0,0,0.45)", fontWeight: 300 }}>{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span key={j} className="text-xs font-mono px-2.5 py-1 rounded-lg"
                      style={{ background: "rgba(0,0,0,0.04)", color: "rgba(0,0,0,0.4)" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
