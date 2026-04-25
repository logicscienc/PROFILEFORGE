import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function GenerateButton({ onClick, isDisabled, isLoading }) {
  const btnRef = useRef(null);

 useEffect(() => {
  const ctx = gsap.context(() => {
    if (!isLoading) {
      gsap.to(btnRef.current, {
        scale: 1.05,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: "power1.inOut",
      });
    }
  }, btnRef);

  return () => ctx.revert(); 
}, [isLoading]);

  const handleClick = () => {
    if (isDisabled || isLoading) return;

    // click animation (shrink)
    gsap.to(btnRef.current, {
      scale: 0.9,
      duration: 0.15,
      yoyo: true,
      repeat: 1,
      ease: "power1.inOut",
      onComplete: () => {
        onClick(); // trigger parent action
      },
    });
  };

  return (
    <div className="w-full flex justify-center mt-16">
      <button
        ref={btnRef}
        onClick={handleClick}
        disabled={isDisabled || isLoading}
        className={`px-10 py-4 text-lg uppercase tracking-wider border transition duration-300
          ${
            isDisabled
              ? "border-gray-600 text-gray-600 cursor-not-allowed"
              : "border-white text-white hover:bg-white hover:text-black"
          }
        `}
      >
        {isLoading ? "Generating..." : "Generate Profile"}
      </button>
    </div>
  );
}