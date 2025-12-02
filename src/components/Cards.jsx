import { motion } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";
import { useInViewOnce } from "../hooks/useInViewOnce";

const cards = [
  {
    title: "Card one placeholder heading",
    body: "Supporting text that closely mirrors the reference length."
  },
  {
    title: "Card two placeholder heading",
    body: "Secondary descriptive copy with balanced character count."
  },
  {
    title: "Card three placeholder heading",
    body: "Tertiary card description to maintain grid proportions."
  }
];

export function Cards() {
  const cardAnim = useAnimationMap(".cards .card", "onEnterViewport");
  const [ref, inView] = useInViewOnce();

  return (
    <section
      ref={ref}
      className="cards max-w-screen-2xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-6"
    >
      {cards.map((card, index) => (
        <motion.article
          key={card.title}
          className="card bg-surface rounded-lg p-6 shadow-sm border border-slate-100"
          initial={cardAnim?.initial || { y: 22, opacity: 0 }}
          animate={
            inView
              ? cardAnim?.animate || { y: 0, opacity: 1 }
              : cardAnim?.initial || { y: 22, opacity: 0 }
          }
          transition={{
            ...(cardAnim?.transition || {
              delay: 0.08,
              duration: 0.64,
              ease: [0.22, 1, 0.36, 1]
            }),
            delay:
              ((cardAnim?.entry?.startDelayMs || 80) +
                (cardAnim?.staggerMs || 80) * index) /
              1000
          }}
        >
          <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
          <p className="text-muted text-sm">{card.body}</p>
        </motion.article>
      ))}
    </section>
  );
}


