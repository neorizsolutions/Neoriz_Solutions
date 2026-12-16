import { useEffect, useRef } from "react";

export default function MagneticButton({ children, className = "", onClick, ...props }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let engine;
    let disposed = false;
    import("gsap").then(({ default: gsap }) => {
      if (!disposed) engine = gsap;
    }).catch(() => { /* The button remains usable if its optional animation cannot load. */ });

    const onMouseMove = (e) => {
      if (!engine) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Pull strength factor
      const strength = 0.35;

      engine.to(container, {
        x: x * strength,
        y: y * strength,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onMouseLeave = () => {
      if (!engine) return;
      engine.to(container, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      disposed = true;
      engine?.killTweensOf(container);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      onClick={onClick}
      style={{ display: "inline-block" }}
      {...props}
    >
      {children}
    </div>
  );
}
