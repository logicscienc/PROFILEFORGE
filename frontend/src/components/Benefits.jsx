import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Benefits() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      const nums = self.selector(".benefit-num");

      gsap.from(nums, {
        x: (i, el) => 1 - parseFloat(el.getAttribute("data-speed")),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          scrub: 1.5,
        },
      });

      // Rotate square
      gsap.from(".about-square", {
        rotation: 720,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    "Create professional, polished GitHub README files in seconds without manual effort or technical complexity.",
    "Leverage intelligent algorithms to craft unique, tailored README content that reflects your specific project and coding style, moving beyond one-size-fits-all templates.",
    "Transform traditional resume information into compelling GitHub profile documentation that showcases your expertise, experience, and technical achievements in a modern format.",
    "Create an impressive professional presence that catches the attention of hiring managers and technical recruiters by presenting your best work and capabilities through well-crafted README content.",
    "Get beautifully formatted, visually appealing README files with contemporary design principles that are production-ready and require no additional styling or customization.",
    "Receive intelligent, specific recommendations and insights to continuously enhance your README, profile, and overall developer brand based on industry best practices and recruiter preferences.",
  ];

  return (
    <section ref={sectionRef} className="w-full py-32  text-white">
      

        {/* TITLE */}
        <h2 className="relative text-[60px] uppercase font-extrabold mb-20 text-center">
          benef<span className="text-transparent stroke-text">its</span>

          <span className="absolute w-[130px] h-[130px] border border-white/30 top-1 left-1/2 -translate-x-1/3 -translate-y-1/3 -z-10 about-square shadow-[0_0_40px_rgba(255,255,255,0.15)] opacity-60"></span>
        </h2>

        {/* GRID */}
       <div className="max-w-[2000px] mx-auto px-6">
  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    
    {benefits.map((text, i) => (
      <li
        key={i}
        className="flex flex-col items-center text-center gap-4 w-full"
      >
        <span
          className="benefit-num text-[50px] text-transparent stroke-text"
          data-speed={-150 - i * 20}
        >
          /0{i + 1}
        </span>

        <p className="text-gray-400 text-lg">
          {text}
        </p>
      </li>
      
    ))}

  </ul>
</div>

      
    </section>
  );
}