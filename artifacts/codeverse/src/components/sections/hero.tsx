import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal, ChevronRight } from "lucide-react";
import { MatrixRain } from "@/components/ui/matrix-rain";

const codeSnippet = `const engine = new CodeVerse.Engine({
  mode: "insane",
  particles: true,
  performance: "maximum"
});

await engine.ignite();
console.log("Welcome to the future.");`;

export const Hero = () => {
  const [displayedCode, setDisplayedCode] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedCode(codeSnippet.substring(0, i));
      i++;
      if (i > codeSnippet.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-white">
      <MatrixRain />
      
      {/* Floating Syntax Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { text: "=>", left: "10%", top: "20%", delay: 0 },
          { text: "{}", left: "80%", top: "15%", delay: 1 },
          { text: "[]", left: "75%", top: "70%", delay: 2 },
          { text: ";", left: "15%", top: "80%", delay: 0.5 },
          { text: "async", left: "20%", top: "50%", delay: 1.5 },
          { text: "await", left: "85%", top: "40%", delay: 2.5 },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/30 font-mono text-4xl font-bold"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: [0, 0.5, 0], y: -100 }}
            transition={{
              duration: 5,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ left: item.left, top: item.top }}
          >
            {item.text}
          </motion.div>
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-mono text-sm mb-6 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            System Online
          </div>
          <h1 className="text-6xl lg:text-8xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            Code The <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              Future.
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            The most powerful developer platform ever created. Build, ship, and scale at the speed of thought.
          </p>
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(167, 139, 250, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium text-lg flex items-center gap-2 transition-colors"
            >
              Start Building <ChevronRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-medium text-lg transition-colors border border-border hover:border-primary/50"
            >
              Read Docs
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring" }}
          className="relative perspective-1000"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl -z-10 rounded-full" />
          <div className="bg-[#1A1525] rounded-xl overflow-hidden shadow-2xl shadow-primary/20 border border-primary/20 backdrop-blur-xl">
            <div className="flex items-center px-4 py-3 bg-black/40 border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto flex items-center gap-2 text-xs font-mono text-white/50">
                <Terminal className="w-3 h-3" />
                terminal - codeverse
              </div>
            </div>
            <div className="p-6 font-mono text-sm sm:text-base leading-relaxed min-h-[250px]">
              <div className="text-purple-300">
                <span className="text-pink-400">import</span> {"{ "}
                <span className="text-white">Engine</span>
                {" }"} <span className="text-pink-400">from</span> <span className="text-green-300">"@codeverse/core"</span>;
              </div>
              <br />
              <div className="text-gray-300 whitespace-pre font-mono">
                {displayedCode}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-primary align-middle ml-1"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
