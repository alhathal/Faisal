import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const codeLines = [
  "const server = new EdgeServer({ port: 8080 });",
  "server.use(cors());",
  "server.route('/api/v1', apiRouter);",
  "await server.start();",
  "console.log('Server running on edge node xyz-99');",
  "// Incoming connection from 192.168.1.1",
  "const session = await auth.verify(token);",
  "if (!session.valid) throw new Error('Unauthorized');",
  "const data = await db.query('SELECT * FROM users');",
  "return Response.json(data);",
  "// Connection closed",
  "server.scale({ replicas: 10 });",
  "// Scaling complete in 42ms"
];

export const Showcase = () => {
  const [activeLines, setActiveLines] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLines(prev => {
        const next = [...prev, prev.length];
        if (next.length > codeLines.length) return [];
        return next;
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-2xl bg-[#0d0914] border border-primary/20 shadow-2xl shadow-primary/10 overflow-hidden">
              <div className="flex items-center px-4 py-3 bg-black/60 border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                </div>
              </div>
              <div className="p-6 font-mono text-sm sm:text-base leading-loose h-[400px] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d0914] z-10 pointer-events-none" />
                
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 50 }}
                    animate={activeLines.includes(i) ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-center gap-4 ${
                      line.startsWith('//') ? 'text-gray-500' :
                      line.includes('Error') ? 'text-red-400' :
                      line.includes('console.log') ? 'text-blue-300' :
                      'text-purple-300'
                    }`}
                  >
                    <span className="text-gray-700 select-none w-6 text-right shrink-0">{i + 1}</span>
                    <span className="whitespace-pre">{line}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Watch your code <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                come alive.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Experience the flow of execution with our real-time visualizer. Understand complex data streams, spot bottlenecks instantly, and debug with the power of visual intuition.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time execution tracing",
                "Visual memory allocation maps",
                "Instant anomaly detection",
                "Collaborative live-debugging"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    ✓
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
