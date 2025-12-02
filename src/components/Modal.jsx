import { motion } from "framer-motion";
import { useEffect } from "react";

export default function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div className="modal fixed inset-0 z-50 flex items-center justify-center">
      <motion.div className="backdrop absolute inset-0 bg-black" initial={{ opacity:0 }} animate={{ opacity:0.48 }} exit={{ opacity:0 }} transition={{ duration:0.28 }} onClick={onClose} />
      <motion.div className="container relative bg-white rounded-lg p-6 z-10 max-w-lg w-full"
        initial={{ scale:0.96, y:18, opacity:0 }}
        animate={{ scale:1, y:0, opacity:1 }}
        exit={{ scale:0.96, y:18, opacity:0 }}
        transition={{ duration:0.42, ease:[0.22,1,0.36,1] }}>
        <button className="absolute right-4 top-4" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </motion.div>
    </div>
  );
}


