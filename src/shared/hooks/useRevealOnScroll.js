import { useEffect, useRef } from "react";
export function useRevealOnScroll() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("play-project-animation");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}
