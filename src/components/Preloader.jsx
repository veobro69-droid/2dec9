import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";

export function Preloader() {
  const [done, setDone] = useState(false);
  const logoAnim = useAnimationMap(".preloader .logo", "onLoad");
  const progressAnim = useAnimationMap(".preloader .progress", "onLoad");

  useEffect(() => {
    const total = Math.max(
      (logoAnim?.entry?.durationMs || 820) + (logoAnim?.entry?.startDelayMs || 0),
      (progressAnim?.entry?.durationMs || 600) +
        (progressAnim?.entry?.startDelayMs || 120)
    );
    const t = setTimeout(() => setDone(true), total);
    return () => clearTimeout(t);
  }, [logoAnim, progressAnim]);

  if (done) return null;

  return (
    <div className="preloader fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg">
      <motion.div
        className="logo mb-4"
        initial={logoAnim?.initial || { scale: 0.92, opacity: 0 }}
        animate={logoAnim?.animate || { scale: 1, opacity: 1 }}
        transition={logoAnim?.transition || { duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/assets/logo-placeholder.svg"
          alt="Loading logo"
          className="h-10 w-auto"
        />
      </motion.div>
      <div className="w-40 h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <motion.div
          className="progress h-full bg-primary"
          initial={progressAnim?.initial || { width: "0%" }}
          animate={progressAnim?.animate || { width: "100%" }}
          transition={progressAnim?.transition || { duration: 0.6, ease: "linear", delay: 0.12 }}
        />
      </div>
    </div>
  );
}


