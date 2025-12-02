import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "../components/Hero";
import Modal from "../components/Modal";
import { Nav } from "../components/Nav";
import { Preloader } from "../components/Preloader";
import { Features } from "../components/Features";
import { Cards } from "../components/Cards";
import { Parallax } from "../components/Parallax";
import { Footer } from "../components/Footer";
import { Toast } from "../components/Toast";
import { Tooltip } from "../components/Tooltip";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const triggerRef = useRef(null);
  const lastFocusedRef = useRef(null);

  // Modal focus trap and return
  useEffect(() => {
    if (!modalOpen) return;

    const modalRoot = document.querySelector(".modal .container");
    if (!modalRoot) return;

    const focusableSelectors =
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(
      modalRoot.querySelectorAll(focusableSelectors)
    ).filter((el) => !el.hasAttribute("disabled"));

    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (document.activeElement && document.activeElement !== document.body) {
      lastFocusedRef.current = document.activeElement;
    } else if (triggerRef.current) {
      lastFocusedRef.current = triggerRef.current;
    }

    first.focus();

    const handleKeyDown = (event) => {
      if (event.key !== "Tab") return;
      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    modalRoot.addEventListener("keydown", handleKeyDown);
    return () => modalRoot.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const handleCloseModal = () => {
    setModalOpen(false);
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
    }
  };

  return (
    <div id="top" className="min-h-screen bg-bg text-dark">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <Nav />
      <main
        id="main"
        className="pt-20"
      >
        <section className="max-w-screen-2xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:pr-12">
            <Hero />
            <div className="mt-6 flex items-center gap-4">
              <button
                ref={triggerRef}
                className="cta-primary rounded-lg px-6 py-3 bg-primary text-white text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setModalOpen(true)}
              >
                Primary placeholder CTA
              </button>
              <Tooltip label="Secondary action tooltip placeholder">
                <button className="rounded-lg px-5 py-3 border border-slate-300 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  Secondary placeholder CTA
                </button>
              </Tooltip>
            </div>
          </div>
          <div className="hero visual">
            {/* created-for-animation-map */}
            <div className="relative w-full h-80 rounded-3xl bg-surface shadow-lg border border-slate-100 flex items-center justify-center text-muted text-sm">
              Hero visual placeholder matching approximate reference framing.
            </div>
          </div>
        </section>

        <Parallax />
        <Features />
        <Cards />
      </main>
      <Footer />

      <AnimatePresence>
        {modalOpen && (
          <Modal isOpen={modalOpen} onClose={handleCloseModal}>
            <h2 className="text-xl font-semibold mb-3">
              Modal placeholder heading preserving character length
            </h2>
            <p className="text-sm text-muted mb-4">
              Supporting modal description text with neutral content and similar
              length to maintain layout and motion behavior.
            </p>
            <button
              className="rounded-md bg-primary text-white px-4 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => {
                handleCloseModal();
                setToastVisible(true);
              }}
            >
              Confirm placeholder action
            </button>
          </Modal>
        )}
      </AnimatePresence>

      <Toast
        visible={toastVisible}
        onHide={() => setToastVisible(false)}
        message="Toast placeholder message with comparable length."
      />
    </div>
  );
}


