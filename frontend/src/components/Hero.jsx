 import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import image from "../assets/image.avif";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = titleRef.current.querySelectorAll(".char");

      // Entry animation (text)
      gsap.from(chars, {
        opacity: 0,
        yPercent: 130,
        stagger: 0.05,
        duration: 1,
        ease: "back.out",
      });

      // Image reveal animation
      gsap.to(imgRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        scale: 1,
        duration: 1.5,
        ease: "expo.out",
      });

      //  Scroll parallax (text)
       gsap.to(titleRef.current.querySelector(".title_paralax"), {
        yPercent: -150,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          scrub: true,
        },
       });

       //  Scroll parallax (image)
       gsap.to(imgRef.current, {
        xPercent: -70,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          scrub: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert(); 
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen w-full flex items-center justify-center relative px-10 bg-[#0a0a0a]"
    >
      {/* Title */}
      <h1
        ref={titleRef}
        className="font-syne text-white text-[90px] uppercase text-center font-extrabold mix-blend-difference z-10 leading-[0.9]"
      >
        <span className="inline-block title_paralax">
          {"PROFILEFORGE".split("").map((char, i) => (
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

      {/* Image */}
      <div className="absolute right-20 top-0 w-[45%] h-full">
  <div
    ref={imgRef}
    className="w-full h-full"
    style={{
      clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
    }}
  >
    <img
      src={image}
      className="w-full h-full object-cover scale-[1.2]"
    />
  </div>
</div>
    </section>
  );
} 
