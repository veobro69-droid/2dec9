import { useEffect, useState } from "react";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";

export function Parallax() {
  const { scrollYProgress } = useViewportScroll();
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window.innerWidth;
    if (w <= 640) {
      setDisabled(true);
    }
  }, []);

  const backAnim = useAnimationMap(".parallax .layer-back", "onScroll");
  const midAnim = useAnimationMap(".parallax .layer-mid", "onScroll");
  const frontAnim = useAnimationMap(".parallax .layer-front", "onScroll");

  const backY = useTransform(
    scrollYProgress,
    [0, 1],
    disabled ? ["0%", "0%"] : [backAnim?.initial?.translateY || "0%", backAnim?.final?.translateY || "-10%"]
  );
  const midY = useTransform(
    scrollYProgress,
    [0, 1],
    disabled ? ["0%", "0%"] : [midAnim?.initial?.translateY || "0%", midAnim?.final?.translateY || "-6%"]
  );
  const frontY = useTransform(
    scrollYProgress,
    [0, 1],
    disabled ? ["0%", "0%"] : [frontAnim?.initial?.translateY || "0%", frontAnim?.final?.translateY || "-3%"]
  );

  return (
    <section className="parallax relative h-72 overflow-hidden bg-gradient-to-b from-bg to-surface">
      <motion.div
        className="layer-back absolute inset-x-0 top-0 h-72 bg-primary/10"
        style={{ y: backY }}
      />
      <motion.div
        className="layer-mid absolute inset-x-10 top-10 h-56 rounded-3xl bg-secondary/10"
        style={{ y: midY }}
      />
      <motion.div
        className="layer-front absolute inset-x-20 top-16 h-40 rounded-3xl bg-surface shadow-lg border border-slate-100 flex items-center justify-center text-sm text-muted"
        style={{ y: frontY }}
      >
        Parallax placeholder visual preserving spatial composition.
      </motion.div>
    </section>
  );
}


