
import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-accent-border)] bg-white/90 text-[var(--color-accent)] shadow-[0_5px_20px_rgba(13,148,136,0.12)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--color-accent)] hover:text-white hover:shadow-[0_10px_30px_rgba(13,148,136,0.25)] md:bottom-10 md:right-10 ${
        isVisible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-5 scale-75 opacity-0"
      }`}
    >
      <FaArrowUp className="text-base transition-transform duration-300 group-hover:-translate-y-1" />
    </button>
  );
};

export default ScrollToTopButton;