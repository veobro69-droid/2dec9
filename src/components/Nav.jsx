import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAnimationMap } from "../lib/useAnimationMap";

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  const headerAnim = useAnimationMap("header", "onScrollHide");
  const navItemsAnim = useAnimationMap(".nav .item", "onNavOpen");

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScroll(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScroll]);

  const headerVariants =
    headerAnim && headerAnim.initial && headerAnim.animate
      ? {
          visible: { y: 0, transition: headerAnim.transition },
          hidden: { y: headerAnim.animate.y, transition: headerAnim.transition }
        }
      : {
          visible: { y: 0 },
          hidden: { y: "-100%" }
        };

  const itemsTransition =
    navItemsAnim && navItemsAnim.transition
      ? navItemsAnim.transition
      : { delay: 0.08, duration: 0.48, ease: [0.22, 1, 0.36, 1] };

  const itemsInitial =
    navItemsAnim && navItemsAnim.initial
      ? navItemsAnim.initial
      : { y: 18, opacity: 0 };

  const itemsAnimate =
    navItemsAnim && navItemsAnim.animate
      ? navItemsAnim.animate
      : { y: 0, opacity: 1 };

  const navItems = ["Section A", "Section B", "Section C"];

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-40 bg-surface/80 backdrop-blur border-b border-slate-200"
      variants={headerVariants}
      animate={hidden ? "hidden" : "visible"}
    >
      <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center justify-between nav">
        <a href="#top" className="flex items-center gap-2">
          <img
            src="/assets/logo-placeholder.svg"
            alt="Placeholder logo"
            className="logo h-7 w-auto"
          />
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item}
              className="item text-sm text-muted hover:text-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1"
              initial={itemsInitial}
              animate={open ? itemsAnimate : itemsAnimate}
              transition={{
                ...itemsTransition,
                delay:
                  (itemsTransition.delay || 0) +
                  (navItemsAnim?.staggerMs || 36) * index / 1000
              }}
            >
              {item}
            </motion.button>
          ))}
        </nav>
        <button
          className="md:hidden inline-flex items-center justify-center rounded-md px-3 py-2 border border-slate-300 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="md:hidden bg-surface border-t border-slate-200 px-6 pb-4 nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item, index) => (
              <motion.button
                key={item}
                className="item block w-full text-left text-sm text-muted py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                initial={itemsInitial}
                animate={itemsAnimate}
                transition={{
                  ...itemsTransition,
                  delay:
                    (itemsTransition.delay || 0) +
                    (navItemsAnim?.staggerMs || 36) * index / 1000
                }}
              >
                {item}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}


