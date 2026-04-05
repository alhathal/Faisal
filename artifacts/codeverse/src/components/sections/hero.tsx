import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal, ChevronRight } from "lucide-react";
import { LiquidGradient } from "@/components/ui/liquid-gradient";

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
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Liquid gradient WebGL background */}
      <LiquidGradient />

      {/* Floating Syntax Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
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
            className="absolute text-primary/20 font-mono text-4xl font-light"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: [0, 0.4, 0], y: -100 }}
            transition={{
              duration: 5,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: item.left, top: item.top }}
          >
            {item.text}
          </motion.div>
        ))}
      </div>

      <div className="container relative z-20 mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Status badge — liquid glass */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-primary font-mono text-sm mb-8 border"
            style={{
              background: "rgba(167, 139, 250, 0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderColor: "rgba(167, 139, 250, 0.3)",
              boxShadow: "0 2px 16px rgba(167,139,250,0.15), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            System Online
          </div>

          {/* Headline — thin fonts */}
          <h1 className="text-6xl lg:text-8xl font-thin tracking-tight text-foreground mb-6 leading-[1.05]">
            Code The{" "}
            <br />
            <span className="font-light text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-violet-500">
              Future.
            </span>
          </h1>

          <p className="text-xl font-light text-foreground/60 mb-10 leading-relaxed max-w-lg">
            The most powerful developer platform ever created. Build, ship, and scale at the speed of thought.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            {/* Primary liquid glass button */}
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(167,139,250,0.45), inset 0 1px 0 rgba(255,255,255,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl font-light text-lg flex items-center gap-2 transition-all duration-300 text-violet-900"
              style={{
                background: "rgba(167, 139, 250, 0.25)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(167, 139, 250, 0.5)",
                boxShadow: "0 4px 24px rgba(167,139,250,0.25), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(167,139,250,0.2)",
              }}
            >
              Start Building <ChevronRight className="w-5 h-5" />
            </motion.button>

            {/* Secondary liquid glass button */}
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(167,139,250,0.2), inset 0 1px 0 rgba(255,255,255,0.8)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-2xl font-light text-lg transition-all duration-300 text-foreground/70"
              style={{
                background: "rgba(255, 255, 255, 0.35)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow: "0 4px 24px rgba(167,139,250,0.08), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(167,139,250,0.1)",
              }}
            >
              Read Docs
            </motion.button>
          </div>
        </motion.div>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring" }}
          className="relative perspective-1000"
        >
          <div
            className="absolute inset-0 blur-3xl -z-10 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%)" }}
          />
          <div
            className="rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: "rgba(15, 10, 30, 0.82)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(167,139,250,0.2)",
              boxShadow: "0 20px 60px rgba(124,58,237,0.25), inset 0 1px 0 rgba(167,139,250,0.15)",
            }}
          >
            <div className="flex items-center px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.25)" }}>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto flex items-center gap-2 text-xs font-mono text-white/40 font-light">
                <Terminal className="w-3 h-3" />
                terminal — codeverse
              </div>
            </div>
            <div className="p-6 font-mono text-sm sm:text-base leading-relaxed min-h-[250px]">
              <div className="text-purple-300 font-light">
                <span className="text-pink-400">import</span>{" "}
                {"{ "}
                <span className="text-white font-normal">Engine</span>
                {" }"}{" "}
                <span className="text-pink-400">from</span>{" "}
                <span className="text-green-300">"@codeverse/core"</span>;
              </div>
              <br />
              <div className="text-gray-300 whitespace-pre font-mono font-light">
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

      {/* Bottom fade to white for smooth section transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(245,240,255,0.6))" }}
      />
    </section>
  );
};
