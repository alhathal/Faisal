import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "It's like someone took the best parts of every developer tool, injected them with superpowers, and put them in a beautifully designed package.",
    author: "Sarah Chen",
    role: "Lead Architect, TechCorp"
  },
  {
    quote: "We migrated our entire microservices architecture to CodeVerse in a weekend. Our deployment times went from 15 minutes to 1.2 seconds. Absurd.",
    author: "Marcus Johnson",
    role: "CTO, StartupX"
  },
  {
    quote: "I used to spend 40% of my time fighting with DevOps tooling. Now I just write code and CodeVerse handles the rest. It feels like magic.",
    author: "Elena Rodriguez",
    role: "Senior Engineer, CloudScale"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 bg-secondary/50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold">Loved by top engineers</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring" }}
              className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all"
            >
              <div className="flex gap-1 mb-6 text-primary">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-foreground text-lg italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div>
                <div className="font-bold text-foreground">{t.author}</div>
                <div className="text-primary text-sm font-medium">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
