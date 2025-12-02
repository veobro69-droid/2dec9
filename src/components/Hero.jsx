import { motion } from "framer-motion";

const lineVariant = {
  hidden: { y: 32, opacity: 0 },
  visible: (i=0) => ({ y: 0, opacity: 1, transition: { delay: 0.2 + i * 0.06, duration: 0.72, ease: [0.22,1,0.36,1] } })
};

export default function Hero({ lines = ["Your main headline line one", "Your main headline line two"] }) {
  return (
    <section className="hero container mx-auto px-6 py-20 relative">
      <div className="max-w-2xl">
        <motion.p initial={{ y: 16, opacity: 0 }} animate={{ y:0, opacity:1 }} transition={{ delay:0.12, duration:0.42, ease:[0.22,1,0.36,1] }} className="eyebrow text-sm uppercase tracking-wide text-muted mb-3">Eyebrow</motion.p>

        <h1 className="heading text-5xl font-bold leading-tight">
          {lines.map((text, i) => (
            <motion.span custom={i} initial="hidden" animate="visible" variants={lineVariant} key={i} className="block">
              {text}
            </motion.span>
          ))}
        </h1>

        <motion.p initial={{ y:22, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ delay:0.42, duration:0.7, ease:[0.22,1,0.36,1] }} className="sub mt-4 text-lg text-muted">
          Placeholder subheading text with similar length to reference to preserve layout.
        </motion.p>

        <motion.div initial={{ scale:0.98, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:0.6, duration:0.52, ease:[0.22,1,0.36,1] }} className="mt-8 flex gap-4">
          <motion.button whileHover={{ y: -6 }} className="btn-primary rounded-lg px-6 py-3 shadow-sm transform transition-all" style={{ willChange: "transform" }}>Primary CTA</motion.button>
          <button className="btn-ghost rounded-lg px-6 py-3">Secondary</button>
        </motion.div>
      </div>
      <div className="hero-visual absolute right-8 top-24 w-1/2 pointer-events-none">
        {/* Hero visual: include image or Lottie with clip-path reveal per animation-map */}
      </div>
    </section>
  );
}


