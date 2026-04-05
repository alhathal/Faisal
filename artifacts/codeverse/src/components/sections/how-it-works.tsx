import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Write",
    desc: "Connect your repo or use our web IDE. The neural engine instantly indexes your entire codebase."
  },
  {
    num: "02",
    title: "Compile",
    desc: "Our distributed build system compiles your project across 100+ parallel nodes in milliseconds."
  },
  {
    num: "03",
    title: "Deploy",
    desc: "Your application is instantly replicated to the edge, serving users from their closest datacenter."
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-32 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            From idea to global <br/> in <span className="text-primary">3 seconds.</span>
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-secondary -translate-y-1/2 hidden md:block" />
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative bg-white pt-8"
              >
                <div className="w-16 h-16 mx-auto bg-primary rounded-2xl flex items-center justify-center text-white font-mono text-xl font-bold mb-8 shadow-lg shadow-primary/30 relative z-10">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-center mb-4">{step.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
