import { motion } from "framer-motion";
import { useRef } from "react";
import { Globe, Smartphone, Server, Layers, Code2, Cpu } from "lucide-react";
import { PrismCanvas } from "@/components/ui/prism-canvas";
import { useLang } from "@/context/language";

const featuresEn = [
  { icon: Globe, title: "Web Development", description: "Full-stack web apps with modern frameworks, clean architecture, and production-grade performance." },
  { icon: Smartphone, title: "iOS Development", description: "Native iOS apps with SwiftUI, polished to pixel-perfect quality and shipped to the App Store." },
  { icon: Smartphone, title: "Android Development", description: "Native Android apps with Jetpack Compose — fast, responsive, and built for real users." },
  { icon: Server, title: "Backend Systems", description: "Distributed backends, REST APIs, databases, and cloud infrastructure engineered to scale." },
  { icon: Layers, title: "System Design", description: "Architecture decisions that hold up — microservices, queues, caches, and data pipelines." },
  { icon: Cpu, title: "Design & UI/UX", description: "Interfaces that feel as good as they look. Design systems, prototypes, and visual identity." },
];

const featuresAr = [
  { icon: Globe, title: "تطوير الويب", description: "تطبيقات ويب متكاملة بأطر عمل حديثة، بنية نظيفة، وأداء على مستوى الإنتاج." },
  { icon: Smartphone, title: "تطوير iOS", description: "تطبيقات iOS أصيلة بـ SwiftUI، مصقَّلة بجودة عالية ومُرسَلة لـ App Store." },
  { icon: Smartphone, title: "تطوير أندرويد", description: "تطبيقات أندرويد أصيلة بـ Jetpack Compose — سريعة وسلسة ومبنية للمستخدمين الحقيقيين." },
  { icon: Server, title: "الأنظمة الخلفية", description: "خلفيات موزعة، REST APIs، قواعد بيانات، وبنية تحتية سحابية مهيأة للتوسع." },
  { icon: Layers, title: "تصميم الأنظمة", description: "قرارات معمارية تصمد — microservices، طوابير، ذاكرات تخزين مؤقت، وخطوط بيانات." },
  { icon: Cpu, title: "التصميم وتجربة المستخدم", description: "واجهات تُشعر بالجودة بقدر ما تبدو عليها. أنظمة تصميم، نماذج أولية، وهوية بصرية." },
];

export const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t, isAr } = useLang();
  const features = isAr ? featuresAr : featuresEn;

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden" style={{ background: "#07041a" }}>

      {/* Full-bleed PRISM WebGL background */}
      <div className="absolute inset-0 z-0">
        <PrismCanvas className="w-full h-full" />
      </div>

      {/* Blur overlay — gives the "blur" to the WebGL canvas */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
          background: "linear-gradient(180deg, rgba(7,4,26,0.55) 0%, rgba(7,4,26,0.3) 40%, rgba(7,4,26,0.55) 100%)",
        }}
      />

      {/* Purple glow blobs */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen py-16 px-4 sm:px-6">

        {/* Hero text block — glowing, light */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 mb-8 rounded-full font-mono text-xs tracking-[0.3em] uppercase border"
            style={{
              color: "rgba(196,181,253,0.9)",
              borderColor: "rgba(139,92,246,0.3)",
              background: "rgba(139,92,246,0.1)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 0 20px rgba(139,92,246,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            {t("What I Build", "ماذا أبني")}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-thin tracking-tight mb-6 leading-[1.05]"
            style={{
              color: "rgba(255,255,255,0.95)",
              textShadow:
                "0 0 40px rgba(167,139,250,0.6), 0 0 80px rgba(139,92,246,0.35), 0 0 160px rgba(124,58,237,0.2)",
            }}
          >
            {t("Every", "كل")}{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #e9d5ff 0%, #a78bfa 40%, #c4b5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 24px rgba(167,139,250,0.7))",
              }}
            >
              {t("platform.", "منصة.")}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg font-light max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "rgba(196,181,253,0.7)",
              textShadow: "0 0 30px rgba(139,92,246,0.3)",
            }}
          >
            {t(
              "Web, iOS, Android, backend, systems — I build across the full stack with a focus on craft and performance.",
              "ويب، iOS، أندرويد، خلفية، أنظمة — أبني عبر المكدس الكامل مع التركيز على الحرفية والأداء."
            )}
          </motion.p>
        </div>

        {/* Feature cards — glass morphism over the dark prism bg */}
        <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 90, damping: 18 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative p-7 rounded-2xl overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(167,139,250,0.18)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)",
                transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  background: "radial-gradient(circle at 50% 0%, rgba(167,139,250,0.12) 0%, transparent 60%)",
                  boxShadow: "inset 0 1px 0 rgba(167,139,250,0.3)",
                }}
              />

              {/* Animated border glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ border: "1px solid rgba(167,139,250,0.4)", boxShadow: "0 0 20px rgba(139,92,246,0.2)" }}
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(139,92,246,0.15)",
                    border: "1px solid rgba(167,139,250,0.25)",
                    boxShadow: "0 0 16px rgba(139,92,246,0.2)",
                  }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: "#c4b5fd" }} />
                </div>

                <h3
                  className="text-lg font-light mb-3 transition-all duration-300"
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    textShadow: "0 0 20px rgba(167,139,250,0)",
                  }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm font-light leading-relaxed flex-grow" style={{ color: "rgba(196,181,253,0.55)" }}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade into next white section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-30 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }}
      />
    </section>
  );
};
