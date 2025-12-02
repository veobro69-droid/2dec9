import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";

export function Toast({ message, visible, onHide }) {
  const toastAnim = useAnimationMap(".toast", "onEmit");

  useEffect(() => {
    if (!visible || !toastAnim?.entry?.autoHideMs) return;
    const t = setTimeout(onHide, toastAnim.entry.autoHideMs);
    return () => clearTimeout(t);
  }, [visible, toastAnim, onHide]);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed inset-x-0 bottom-4 flex justify-center pointer-events-none"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            className="toast pointer-events-auto bg-dark text-white text-sm px-4 py-3 rounded-lg shadow-lg"
            initial={toastAnim?.initial || { y: 20, opacity: 0 }}
            animate={toastAnim?.animate || { y: 0, opacity: 1 }}
            exit={toastAnim?.initial || { y: 20, opacity: 0 }}
            transition={toastAnim?.transition || { duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


