import { motion } from "framer-motion";
import { Zap, Cpu, Code2, Layers, Globe, Shield } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Hyper-Execution",
    description: "Compile and deploy in milliseconds with our global edge network powered by next-gen V8 engines."
  },
  {
    icon: Cpu,
    title: "Neural Engine",
    description: "AI-assisted coding that predicts your next move and writes boilerplate before you even think it."
  },
  {
    icon: Code2,
    title: "Infinite Syntax",
    description: "Support for over 50 languages with real-time distributed language servers for instant feedback."
  },
  {
    icon: Layers,
    title: "Quantum State",
    description: "Time-travel debugging allows you to step through state changes across your entire distributed system."
  },
  {
    icon: Globe,
    title: "Edge Matrix",
    description: "Your code runs simultaneously in 300+ regions worldwide, guaranteeing zero latency for any user."
  },
  {
    icon: Shield,
    title: "Fort Knox Auth",
    description: "Enterprise-grade security with quantum-resistant encryption baked into the compiler itself."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

export const Features = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute -left-[10%] top-[20%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-secondary text-primary font-mono text-sm font-medium border border-primary/20 uppercase tracking-widest"
          >
            Platform Capabilities
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Built for the <span className="text-primary">Impossible</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We tore down the traditional computing stack and rebuilt it from atoms up. Everything is faster, smarter, and infinitely scalable.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div key={i} variants={itemVariants}>
              <div className="group relative p-8 rounded-2xl bg-white border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 overflow-hidden h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/20">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
