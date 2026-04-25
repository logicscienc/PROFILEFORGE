import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Header() {
  const titleRef = useRef(null);

   useEffect(() => {
     const ctx = gsap.context(() => {
       const chars = titleRef.current.querySelectorAll(".char");

       gsap.from(chars, {
         opacity: 0,
         y:80,
         stagger: 0.05,
         duration: 1,
         ease: "back.out",
       });
     }, titleRef);

     return () => ctx.revert(); 
 }, []);

  return (
    <div className="w-full text-center  mb-12">
        <div className="pt-20 md:pt-28">
      <h1
        ref={titleRef}
        className="font-syne text-white text-[42px] md:text-[70px] uppercase font-extrabold leading-[1.1]  tracking-wide"
      >
        <span className="block">
          {"CREATE PROFILE".split("").map((char, i) => (
            <span key={i} className="char inline-block mx-[2px]">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>

        <span className="block text-transparent stroke-text">
          {"ON GITHUB".split("").map((char, i) => (
            <span key={i} className="char inline-block mx-[2px]">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </h1>

      <p className="text-gray-400  mt-4 md:mt-6 text-base md:text-lg">
        Upload your resume or enter details manually
      </p>
      </div>
    </div>
  );
}