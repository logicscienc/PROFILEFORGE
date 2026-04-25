import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      const letters = self.selector(".letter");

      gsap.from(letters, {
        y: (i, el) => 1 - parseFloat(el.getAttribute("data-speed")),
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white px-4"
    >
      {/* TEXT */}
      <div className="text-[60px] md:text-[80px] uppercase tracking-[10px] md:tracking-[20px] font-extrabold flex flex-wrap justify-center gap-x-2">
        <span className="letter" data-speed="-300">T</span>
        <span className="letter" data-speed="100">R</span>
        <span className="letter" data-speed="300">A</span>
        <span className="letter" data-speed="-300">N</span>
        <span className="letter" data-speed="350">S</span>
        <span className="letter" data-speed="200">F</span>
        <span className="letter" data-speed="-310">O</span>
        <span className="letter" data-speed="200">R</span>
        <span className="letter" data-speed="-340">M</span>
      </div>

      {/* COPYRIGHT */}
      <p className="mt-16 text-gray-500 text-sm tracking-wide text-center">
        © 2026 ProfileForge. Built for developers.
      </p>
    </footer>
  );
}