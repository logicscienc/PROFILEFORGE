import React, { useRef, useEffect } from "react";
import gsap from "gsap";

export default function ManualForm() {
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!formRef.current) return;

      const inputs = formRef.current.querySelectorAll(".form-item");

      if (!inputs.length) return; // 🔥 guard

      // ✅ force visible baseline first
      gsap.set(inputs, { opacity: 1, y: 0 });

      // ✅ then animate safely
      gsap.from(inputs, {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 1,
        ease: "expo.out",
        delay: 0.2,
      });
    }, formRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={formRef}
      className="panel flex flex-col gap-6 w-full min-w-0"
    >
      <input
        type="text"
        placeholder="Your Name"
        className="form-item bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white transition"
      />

      <input
        type="text"
        placeholder="Your Role (e.g. Frontend Developer)"
        className="form-item bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white transition"
      />

      <input
        type="text"
        placeholder="Skills (React, Node, etc)"
        className="form-item bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white transition"
      />

      <textarea
        placeholder="Projects (Describe briefly)"
        rows="3"
        className="form-item bg-transparent border-b border-gray-600 text-white py-2 focus:outline-none focus:border-white transition resize-none"
      />
    </div>
  );
}