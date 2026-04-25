import React, { useEffect, useRef } from 'react';
import AnimatedCard from './AnimatedCard';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from 'react-router-dom';


gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const btnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const btn = btnRef.current;

      // ================= BUTTON HOVER =================
      const onEnter = () => {
        gsap.to(btn, {
          scale: 1.08,
          boxShadow: "0px 10px 30px rgba(255,255,255,0.3)",
          duration: 0.3,
          ease: "power3.out",
        });
      };

      const onLeave = () => {
        gsap.to(btn, {
          scale: 1,
          boxShadow: "0px 0px 0px rgba(255,255,255,0)",
          duration: 0.3,
          ease: "power3.out",
        });
      };

      // ================= MAGNETIC EFFECT =================
      const moveBtn = (e) => {
        const rect = btn.getBoundingClientRect();

        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const resetBtn = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)",
        });
      };

      // Add listeners
      btn.addEventListener("mouseenter", onEnter);
      btn.addEventListener("mouseleave", onLeave);
      btn.addEventListener("mousemove", moveBtn);
      btn.addEventListener("mouseleave", resetBtn);

      // ================= SCROLL ANIMATIONS =================

      // Rotate square
      gsap.from(".about-square", {
        rotation: 720,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          scrub: 1.5,
        },
      });

      // Parallax
      gsap.to(textRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Fade-in
      gsap.from(
        textRef.current.querySelectorAll("h2, p, ul, button"),
        {
          opacity: 0,
          y: 50,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // CLEANUP
      return () => {
        btn.removeEventListener("mouseenter", onEnter);
        btn.removeEventListener("mouseleave", onLeave);
        btn.removeEventListener("mousemove", moveBtn);
        btn.removeEventListener("mouseleave", resetBtn);
      };

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full pt-40 bg-[#0a0a0a]">
      <div className="max-w-[1300px] mx-auto px-10">
        <div className="flex items-center justify-between gap-16">

          {/* LEFT */}
          <div className="w-[600px] flex justify-center">
            <AnimatedCard />
          </div>

          {/* RIGHT */}
          <div ref={textRef} className="max-w-[400px] text-white flex flex-col gap-6 pr-10">

            <h2 className="relative text-[60px] uppercase font-extrabold leading-[0.85] tracking-tight">
              Build a Standout GitHub Profile
              <span className="block text-transparent stroke-text mt-2">
                Without the Guesswork
              </span>

              <span className="absolute w-[160px] h-[160px] border border-white/40 top-0 right-0 translate-x-1/3 -translate-y-1/3 -z-10 about-square shadow-[0_0_40px_rgba(255,255,255,0.15)] opacity-60"></span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Turn your resume or skills into a clean, structured GitHub profile README in seconds.
              No design skills, no formatting struggles — just a polished profile that stands out to recruiters.
            </p>

            <ul className="space-y-4 mb-8">
              <li className='text-gray-300'>✔ Generate personalized GitHub README instantly</li>
              <li className='text-gray-300'>✔ AI-powered structure based on your skills & projects</li>
              <li className='text-gray-300'>✔ Designed to help beginners stand out</li>
              <li className='text-gray-300'>✔ Get actionable suggestions to improve your GitHub profile</li>
            </ul>

            <button
              ref={btnRef}
              className="mt-4 px-8 py-4 bg-white text-black font-semibold rounded-full cursor-pointer"
              onClick={() => navigate('/create')}
            >
              Generate My Profile
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}