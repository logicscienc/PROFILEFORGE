 import React, {useEffect, useRef} from "react";
import gsap from "gsap";
import AI from "../assets/AI.png";
import codebracket from "../assets/codebracket.png";
import github from "../assets/github.png";
import Resume from "../assets/Resume.jpeg";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);



const AnimatedCard = () => {


  const cardRef = useRef(null);
const iconsRef = useRef([]);
const bubblesRef = useRef([]);
const wrapperRef = useRef(null);
bubblesRef.current = [];

useEffect(() => {

  // PARALLAX SETUP
  const cardX = gsap.quickTo(cardRef.current, "x", { duration: 0.6 });
  const cardY = gsap.quickTo(cardRef.current, "y", { duration: 0.6 });

  const iconSetters = iconsRef.current.map(icon => ({
    x: gsap.quickTo(icon, "x", { duration: 0.6 }),
    y: gsap.quickTo(icon, "y", { duration: 0.6 })
  }));

  const bubbleSetters = bubblesRef.current.map(bubble => ({
    x: gsap.quickTo(bubble, "x", { duration: 0.6 }),
    y: gsap.quickTo(bubble, "y", { duration: 0.6 })
  }));

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    cardX(x * 20);
    cardY(y * 20);

    iconSetters.forEach(set => {
      set.x(x * 40);
      set.y(y * 40);
    });

    bubbleSetters.forEach(set => {
      set.x(x * 10);
      set.y(y * 10);
    });
  };

  window.addEventListener("mousemove", handleMouseMove);

  // CARD FLOAT
  gsap.to(cardRef.current, {
    y: -20,
    rotation: 2,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });

  // ICON MOTION
  iconsRef.current.forEach((icon, i) => {
    gsap.to(icon, {
      x: i === 0 ? -20 : 20,
      y: i === 1 ? -20 : 20,
      duration: 3 + i,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  // BUBBLES
  bubblesRef.current.forEach((bubble) => {
    gsap.to(bubble, {
      y: -30 - Math.random() * 20,
      x: Math.random() * 20 - 10,
      scale: 1 + Math.random() * 0.3,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  //  CLEANUP (ALWAYS LAST)
  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };

}, []);


  return (
    <div ref={wrapperRef} className="relative flex items-center justify-center ">
  
  {/* Glow background */}
  <div className="absolute w-[500px] h-[500px]  blur-3xl rounded-full top-20 right-20"></div>

  {/* WRAPPER (IMPORTANT) */}
  <div className="relative flex items-center justify-center">

    {/* MAIN CARD */}
    <div ref={cardRef} className="card relative w-[300px] h-[380px] bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center justify-center p-4">
      
      <img 
        src={Resume} 
        className="w-full h-full object-cover rounded-2xl"
      />
    </div>

    {/* ICONS */}

    {/* GitHub → top-right (3/4 outside) */}
    
    <div ref={(el) => (iconsRef.current[0] = el)} className="icon absolute -top-10 -right-10 w-24 h-24 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.15)]">
      <img src={github} className="w-12 h-12 object-contain"/>
    </div>
    

    {/* AI → bottom-right */}
    
    <div ref={(el) => (iconsRef.current[1] = el)} className="icon absolute -bottom-10 -right-8 w-24 h-24 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.15)]">
      <img src={AI} className="w-12 h-12 object-contain"/>
    </div>
    
    {/* Code → left side */}
    
    <div ref={(el) => (iconsRef.current[2] = el)} className="icon absolute top-1/2 -left-12 w-24 h-24 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.15)]">
      <img src={codebracket} className="w-12 h-12 object-contain"/>
    </div>
    

    {/* BUBBLES */}

{/* Small */}
<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-3 h-3 bg-white/30 rounded-full -top-6 left-0 blur-[1px]"></div>
<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-4 h-4 bg-white/20 rounded-full bottom-0 left-10 blur-[1px]"></div>

{/* Medium */}
<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-6 h-6 bg-gradient-to-br from-white/40 to-white/10 rounded-full top-10 -left-10 backdrop-blur-md shadow-inner"></div>

<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-5 h-5 bg-gradient-to-br from-white/30 to-white/10 rounded-full bottom-16 right-10 backdrop-blur-md"></div>

{/* Large (3D look) */}
<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-10 h-10 bg-gradient-to-br from-white/40 to-white/5 rounded-full top-1/2 -right-16 backdrop-blur-xl shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>

<div ref={(el) => el && bubblesRef.current.push(el)} className="bubble absolute w-8 h-8 bg-gradient-to-br from-white/30 to-transparent rounded-full -bottom-10 left-1/2 backdrop-blur-lg"></div>

  </div>
</div>
  );
};

export default AnimatedCard;