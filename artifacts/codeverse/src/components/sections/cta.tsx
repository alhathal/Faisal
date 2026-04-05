import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white/50 backdrop-blur-xl border border-primary/20 p-12 md:p-20 rounded-3xl shadow-2xl shadow-primary/10"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-foreground">
            Ready to plug in?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Join the matrix of elite developers building the next generation of software. Free for individuals, powerful for teams.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(167, 139, 250, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium text-lg flex items-center justify-center gap-2 transition-all relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">Initialize Account <ChevronRight className="w-5 h-5" /></span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-foreground rounded-lg font-medium text-lg border border-border hover:border-primary/50 transition-colors"
            >
              View Pricing
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
