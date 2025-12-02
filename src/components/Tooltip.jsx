import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";

export function Tooltip({ label, children }) {
  const [open, setOpen] = useState(false);
  const tooltipAnim = useAnimationMap(".tooltip", "onHover");

  const initial = tooltipAnim?.initial || { y: 8, opacity: 0 };
  const animate = tooltipAnim?.animate || { y: 0, opacity: 1 };
  const transition =
    tooltipAnim?.transition || {
      delay: 0.12,
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1]
    };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="tooltip absolute left-1/2 -translate-x-1/2 -top-9 bg-dark text-white text-xs px-2 py-1 rounded-md shadow-sm"
            initial={initial}
            animate={animate}
            exit={initial}
            transition={transition}
            role="tooltip"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


