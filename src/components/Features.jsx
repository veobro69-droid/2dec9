import { motion } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";
import { useInViewOnce } from "../hooks/useInViewOnce";

const items = [
  "Feature item placeholder one with matched length copy.",
  "Feature item placeholder two with similar wording style.",
  "Feature item placeholder three to align visual rhythm."
];

export function Features() {
  const featureAnim = useAnimationMap(".features .item", "onEnterViewport");
  const [ref, inView] = useInViewOnce();

  return (
    <section
      ref={ref}
      className="features max-w-screen-2xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16"
    >
      <div>
        <p className="text-sm uppercase tracking-wide text-muted mb-3">
          Placeholder label
        </p>
        <h2 className="text-3xl font-semibold mb-4">
          Placeholder features heading matching line length
        </h2>
        <p className="text-muted max-w-xl">
          Supporting description copy with neutral wording and comparable length
          to retain layout integrity across breakpoints.
        </p>
      </div>
      <ul className="space-y-4">
        {items.map((text, index) => (
          <motion.li
            key={index}
            className="item bg-surface rounded-lg p-4 shadow-sm border border-slate-100"
            initial={
              featureAnim?.initial || { y: 24, opacity: 0 }
            }
            animate={
              inView
                ? featureAnim?.animate || { y: 0, opacity: 1 }
                : featureAnim?.initial || { y: 24, opacity: 0 }
            }
            transition={{
              ...(featureAnim?.transition || {
                delay: 0.12,
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1]
              }),
              delay:
                ((featureAnim?.entry?.startDelayMs || 120) +
                  (featureAnim?.staggerMs || 66) * index) /
                1000
            }}
          >
            {text}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}


