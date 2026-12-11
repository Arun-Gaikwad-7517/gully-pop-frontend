// import { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import {
//   Sparkles,
//   Zap,
//   RotateCcw,
// } from "lucide-react";

// import berryLabel from "../assets/labels/berry-bomb.png";
// import limeLabel from "../assets/labels/lime-shock.png";
// import orangeLabel from "../assets/labels/orange-riot.png";
// import mangoLabel from "../assets/labels/mango-mad.png";

// import SodaCanScene from "../components/3d/SodaCanScene";

// gsap.registerPlugin(ScrollTrigger);

// const flavours = [
//   {
//     id: "berry",
//     name: "Berry Bomb",
//     shortName: "BERRY",
//     tagline: "BERRY LOUD. BERRY BOLD.",
//     description: "A berry blast that refuses to stay quiet.",
//     color: "#6437A8",
//     accent: "#D8B7FF",
//     sectionColor: "#A978E8",
//     label: berryLabel,
//     splash: "/images/flavours/berry-splash.png",
//     slug: "berry-bomb",
//   },
//   {
//     id: "lime",
//     name: "Lime Shock",
//     shortName: "LIME",
//     tagline: "SOUR FACE. GOOD VIBES.",
//     description: "A zesty hit that brings the shock factor.",
//     color: "#83B936",
//     accent: "#D5F36B",
//     sectionColor: "#B9E86B",
//     label: limeLabel,
//     splash: "/images/flavours/lime-splash2.webp",
//     slug: "lime-shock",
//   },
//   {
//     id: "orange",
//     name: "Orange Riot",
//     shortName: "ORANGE",
//     tagline: "CITRUS WITH ATTITUDE.",
//     description: "A citrus explosion with a rebellious side.",
//     color: "#F47732",
//     accent: "#FFD08A",
//     sectionColor: "#F47732",
//     label: orangeLabel,
//     splash: "/images/flavours/orange-splash.webp",
//     slug: "orange-riot",
//   },
//   {
//     id: "mango",
//     name: "Mango Mad",
//     shortName: "MANGO",
//     tagline: "SWEET. BOLD. UNFILTERED.",
//     description: "A tropical mango madness in every pop.",
//     color: "#E8AD35",
//     accent: "#FFE49A",
//     sectionColor: "#F5C85B",
//     label: mangoLabel,
//     splash: "/images/flavours/mango-splash.webp",
//     slug: "mango-mad",
//   },
// ];

// function CrackTheCan() {
//   const [selectedFlavour, setSelectedFlavour] = useState(flavours[0]);
//   const [isCracked, setIsCracked] = useState(false);
//   const [isAnimating, setIsAnimating] = useState(false);

//   // Triggers rotation inside the actual Three.js model
//   const [spinTrigger, setSpinTrigger] = useState(0);

//   const sectionRef = useRef(null);
//   const canRef = useRef(null);
//   const splashRef = useRef(null);
//   const burstRef = useRef(null);
//   const glowRef = useRef(null);
//   const bubblesRef = useRef(null);
//   const messageRef = useRef(null);
//   const sparksRef = useRef(null);
//   const timelineRef = useRef(null);

//   const previousFlavourRef = useRef(flavours[0].id);

//   const flavourWords = selectedFlavour.name.split(" ");

//   // Entrance animation
//   useEffect(() => {
//     const playEntranceAnimation = () => {
//       if (!canRef.current) return;

//       gsap.killTweensOf(canRef.current);

//       gsap.fromTo(
//         canRef.current,
//         {
//           autoAlpha: 0,
//           y: 45,
//           scale: 0.8,
//         },
//         {
//           autoAlpha: 1,
//           y: 0,
//           scale: 1,
//           duration: 1.2,
//           ease: "power3.out",
//           clearProps: "transform",
//         }
//       );
//     };

//     const trigger = ScrollTrigger.create({
//       trigger: sectionRef.current,
//       start: "top 75%",
//       onEnter: playEntranceAnimation,
//       onEnterBack: playEntranceAnimation,
//     });

//     return () => {
//       trigger.kill();
//       timelineRef.current?.kill();
//       gsap.killTweensOf(canRef.current);
//     };
//   }, []);

//   // Smooth transition when switching flavours
//   useEffect(() => {
//     if (previousFlavourRef.current === selectedFlavour.id) {
//       return;
//     }

//     previousFlavourRef.current = selectedFlavour.id;

//     gsap.killTweensOf(canRef.current);

//     gsap.fromTo(
//       canRef.current,
//       {
//         autoAlpha: 0.5,
//         scale: 0.85,
//         y: 20,
//       },
//       {
//         autoAlpha: 1,
//         scale: 1,
//         y: 0,
//         duration: 0.65,
//         ease: "power3.out",
//         clearProps: "transform,opacity,visibility",
//       }
//     );
//   }, [selectedFlavour]);

//   // Pop and fizz sound
//   const playPopSound = () => {
//     try {
//       const AudioContextClass =
//         window.AudioContext || window.webkitAudioContext;

//       if (!AudioContextClass) return;

//       const audioContext = new AudioContextClass();
//       const now = audioContext.currentTime;

//       if (audioContext.state === "suspended") {
//         audioContext.resume();
//       }

//       // Deep pop
//       const oscillator = audioContext.createOscillator();
//       const gain = audioContext.createGain();

//       oscillator.type = "sine";
//       oscillator.frequency.setValueAtTime(180, now);

//       oscillator.frequency.exponentialRampToValueAtTime(
//         45,
//         now + 0.16
//       );

//       gain.gain.setValueAtTime(0.5, now);

//       gain.gain.exponentialRampToValueAtTime(
//         0.001,
//         now + 0.2
//       );

//       oscillator.connect(gain);
//       gain.connect(audioContext.destination);

//       oscillator.start(now);
//       oscillator.stop(now + 0.2);

//       // Fizzy carbonation sound
//       const bufferSize = Math.floor(
//         audioContext.sampleRate * 0.35
//       );

//       const buffer = audioContext.createBuffer(
//         1,
//         bufferSize,
//         audioContext.sampleRate
//       );

//       const data = buffer.getChannelData(0);

//       for (let i = 0; i < bufferSize; i++) {
//         data[i] = Math.random() * 2 - 1;
//       }

//       const noise = audioContext.createBufferSource();
//       const filter = audioContext.createBiquadFilter();
//       const fizzGain = audioContext.createGain();

//       noise.buffer = buffer;

//       filter.type = "highpass";
//       filter.frequency.value = 1800;

//       fizzGain.gain.setValueAtTime(0.001, now);

//       fizzGain.gain.linearRampToValueAtTime(
//         0.18,
//         now + 0.04
//       );

//       fizzGain.gain.exponentialRampToValueAtTime(
//         0.001,
//         now + 0.35
//       );

//       noise.connect(filter);
//       filter.connect(fizzGain);
//       fizzGain.connect(audioContext.destination);

//       noise.start(now);
//       noise.stop(now + 0.35);

//       noise.onended = () => audioContext.close();
//     } catch (error) {
//       console.warn("Audio unavailable:", error);
//     }
//   };

//   // Reset all visual elements
//   const resetElements = () => {
//     if (canRef.current) {
//       gsap.set(canRef.current, {
//         x: 0,
//         y: 0,
//         scale: 1,
//         autoAlpha: 1,
//       });
//     }

//     const otherElements = [
//       splashRef.current,
//       burstRef.current,
//       glowRef.current,
//       messageRef.current,
//       ...(sparksRef.current?.children || []),
//       ...(bubblesRef.current?.children || []),
//     ].filter(Boolean);

//     gsap.set(otherElements, {
//       clearProps: "all",
//     });
//   };

//   // Select flavour
//   const selectFlavour = (flavour) => {
//     if (isAnimating) return;

//     timelineRef.current?.kill();
//     gsap.killTweensOf(canRef.current);

//     setIsCracked(false);
//     setSelectedFlavour(flavour);

//     resetElements();
//   };

//   // Crack the can
//   const handleCrack = () => {
//     if (isAnimating || isCracked) return;

//     setIsAnimating(true);
//     playPopSound();

//     // Trigger the actual Three.js can rotation
//     setSpinTrigger((previous) => previous + 1);

//     const bubbles = bubblesRef.current?.children || [];
//     const sparks = sparksRef.current?.children || [];

//     timelineRef.current?.kill();
//     resetElements();

//     const tl = gsap.timeline({
//       onComplete: () => {
//         setIsCracked(true);
//         setIsAnimating(false);
//       },
//     });

//     timelineRef.current = tl;

//     // 1. Can shakes
//     tl.to(canRef.current, {
//       x: -9,
//       duration: 0.08,
//     })
//       .to(canRef.current, {
//         x: 9,
//         duration: 0.08,
//       })
//       .to(canRef.current, {
//         x: -6,
//         duration: 0.08,
//       })
//       .to(canRef.current, {
//         x: 6,
//         duration: 0.08,
//       })
//       .to(canRef.current, {
//         x: 0,
//         duration: 0.1,
//       });

//     // 2. Can lifts while the 3D model spins internally
//     tl.to(
//       canRef.current,
//       {
//         y: -35,
//         scale: 1.08,
//         duration: 0.65,
//         ease: "power2.out",
//       },
//       "-=0.1"
//     ).to(canRef.current, {
//       y: 0,
//       scale: 1,
//       duration: 0.4,
//       ease: "bounce.out",
//     });

//     // 3. Splash animation
//     tl.fromTo(
//       splashRef.current,
//       {
//         opacity: 0,
//         scale: 0.3,
//         rotation: -15,
//       },
//       {
//         opacity: 0.95,
//         scale: 1.25,
//         rotation: 0,
//         duration: 0.65,
//         ease: "back.out(1.5)",
//       },
//       "-=0.65"
//     );

//     // 4. Glow
//     tl.to(
//       glowRef.current,
//       {
//         opacity: 0.85,
//         scale: 1.4,
//         duration: 0.2,
//       },
//       "-=0.6"
//     ).to(glowRef.current, {
//       opacity: 0,
//       scale: 1.9,
//       duration: 0.6,
//     });

//     // 5. Explosion ring
//     tl.to(
//       burstRef.current,
//       {
//         opacity: 0.9,
//         scale: 2.5,
//         duration: 0.65,
//         ease: "power2.out",
//       },
//       "-=0.8"
//     ).to(
//       burstRef.current,
//       {
//         opacity: 0,
//         duration: 0.3,
//       },
//       "-=0.2"
//     );

//     // 6. Bubbles
//     tl.to(
//       bubbles,
//       {
//         opacity: 1,
//         x: (index) =>
//           (index % 2 === 0 ? 1 : -1) *
//           (30 + (index % 4) * 18),
//         y: (index) => -90 - (index % 5) * 25,
//         scale: 1.5,
//         stagger: 0.025,
//         duration: 0.8,
//         ease: "power2.out",
//       },
//       "-=0.8"
//     );

//     // 7. Sparks
//     tl.to(
//       sparks,
//       {
//         opacity: 1,
//         scale: 1.4,
//         rotation: 35,
//         stagger: 0.07,
//         duration: 0.4,
//         ease: "back.out(2)",
//       },
//       "-=0.75"
//     );

//     // 8. Final message
//     tl.to(
//       messageRef.current,
//       {
//         opacity: 1,
//         y: 0,
//         scale: 1,
//         duration: 0.6,
//         ease: "back.out(1.7)",
//       },
//       "-=0.3"
//     );
//   };

//   // Replay animation
//   const resetCrack = () => {
//     timelineRef.current?.kill();

//     setIsCracked(false);
//     setIsAnimating(false);

//     resetElements();

//     // Trigger another actual 3D spin
//     setSpinTrigger((previous) => previous + 1);
//   };

//   return (
//     <section
//       id="order"
//       ref={sectionRef}
//       style={{
//         backgroundColor: selectedFlavour.sectionColor,
//         transition: "background-color 0.5s ease",
//       }}
//       className="relative overflow-hidden px-4 pb-20 pt-24 text-[#211936] sm:px-8 sm:pb-24 sm:pt-28 lg:px-16 lg:pt-32"
//     >
//       <div className="relative mx-auto max-w-7xl">

//         {/* Intro */}
//         <div className="text-center">
//           <p className="text-xs font-black tracking-[0.3em] sm:text-sm">
//             <Sparkles className="mr-2 inline" size={16} />
//             THE GULLY POP EXPERIENCE
//           </p>

//           <p className="mt-3 text-xs font-bold tracking-[0.15em] text-[#211936]/60 sm:text-sm">
//             PICK YOUR FLAVOUR. MAKE SOME NOISE.
//           </p>
//         </div>

//         {/* Flavour selector */}
//         <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
//           {flavours.map((flavour) => {
//             const isSelected =
//               selectedFlavour.id === flavour.id;

//             return (
//               <button
//                 key={flavour.id}
//                 type="button"
//                 onClick={() => selectFlavour(flavour)}
//                 disabled={isAnimating}
//                 aria-pressed={isSelected}
//                 className={`rounded-full border-2 px-4 py-2.5 text-[10px] font-black tracking-widest transition-all duration-200 sm:px-5 sm:py-3 sm:text-xs disabled:cursor-not-allowed disabled:opacity-60 ${
//                   isSelected
//                     ? "scale-105 border-[#211936] bg-[#211936] text-white shadow-lg"
//                     : "border-[#211936]/30 bg-transparent text-[#211936] hover:border-[#211936] hover:bg-white/20"
//                 }`}
//               >
//                 {flavour.shortName}
//                 {isSelected && (
//                   <span className="ml-2">✓</span>
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         {/* Product name and 3D can */}
//         <div
//           className="relative mx-auto mt-8 flex min-h-[420px] max-w-5xl items-center justify-center overflow-hidden sm:mt-10 sm:min-h-[540px]"
//           style={{ perspective: "1000px" }}
//         >
//           {/* Large flavour name behind can */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center text-center font-['Anton'] uppercase leading-[0.76] text-[#FFF2D9]"
//             style={{
//               fontSize: "clamp(5.5rem, 17vw, 14rem)",
//               letterSpacing: "-0.035em",
//               textShadow: "0 5px 0 rgba(33,25,54,0.08)",
//             }}
//           >
//             {flavourWords.map((word, index) => (
//               <span key={`${selectedFlavour.id}-${index}`}
//               className="whitespace-nowrap"
//               >
//                 {word}
//               </span>
//             ))}
//           </div>

//           {/* Splash */}
//           <img
//             ref={splashRef}
//             src={selectedFlavour.splash}
//             alt=""
//             className="pointer-events-none absolute z-10 h-[90%] w-full object-contain opacity-0"
//           />

//           {/* Glow */}
//           <div
//             ref={glowRef}
//             className="pointer-events-none absolute z-10 h-64 w-64 rounded-full bg-white opacity-0 blur-3xl"
//           />

//           {/* Explosion ring */}
//           <div
//             ref={burstRef}
//             className="pointer-events-none absolute z-10 h-40 w-40 rounded-full border-[6px] border-white opacity-0 sm:h-52 sm:w-52"
//           />

//           {/* Bubbles */}
//           <div
//             ref={bubblesRef}
//             className="pointer-events-none absolute inset-0 z-20"
//           >
//             {Array.from({ length: 24 }).map((_, index) => (
//               <span
//                 key={index}
//                 className="absolute bottom-[25%] rounded-full border-2 border-white/80 bg-white/30 opacity-0"
//                 style={{
//                   left: `${5 + ((index * 17) % 90)}%`,
//                   width: `${7 + (index % 3) * 5}px`,
//                   height: `${7 + (index % 3) * 5}px`,
//                 }}
//               />
//             ))}
//           </div>

//           {/* 3D Soda Can */}
//           <div
//             ref={canRef}
//             className="relative z-30 h-[380px] w-[210px] sm:h-[520px] sm:w-[340px]"
//             style={{
//               transformStyle: "preserve-3d",
//               willChange: "transform",
//             }}
//           >
//             <SodaCanScene
//               color={selectedFlavour.color}
//               labelTextureUrl={selectedFlavour.label}
//               rotationSpeed={1.2}
//               spinTrigger={spinTrigger}
//             />
//           </div>

//           {/* Sparks */}
//           <div
//             ref={sparksRef}
//             className="pointer-events-none absolute inset-0 z-40"
//           >
//             <Sparkles
//               className="absolute left-[12%] top-[22%] text-white opacity-0"
//               size={38}
//             />

//             <Zap
//               className="absolute right-[12%] top-[25%] opacity-0"
//               color={selectedFlavour.accent}
//               size={40}
//             />

//             <Sparkles
//               className="absolute bottom-[18%] left-[17%] text-white opacity-0"
//               size={30}
//             />

//             <Zap
//               className="absolute bottom-[20%] right-[15%] text-white opacity-0"
//               color="#FFF2D9"
//               size={32}
//             />
//           </div>
//         </div>

//         {/* Flavour details and button */}
//         <div className="relative z-40 mt-1 text-center">
//           <h3 className="font-['Anton'] text-2xl uppercase tracking-wide sm:text-3xl">
//             {selectedFlavour.tagline}
//           </h3>

//           <p className="mx-auto mt-2 max-w-md text-sm text-[#211936]/75 sm:text-base">
//             {selectedFlavour.description}
//           </p>

//           <button
//             type="button"
//             onClick={handleCrack}
//             disabled={isAnimating || isCracked}
//             className="mt-7 rounded-full bg-[#211936] px-10 py-4 text-sm font-black tracking-[0.2em] text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#6437A8] disabled:cursor-not-allowed disabled:opacity-70"
//           >
//             {isAnimating
//               ? "CRACKING..."
//               : isCracked
//                 ? "IT'S POPPED!"
//                 : "CRACK IT!"}

//             <span className="ml-3">↗</span>
//           </button>

//           {!isCracked && (
//             <p className="mt-4 text-[10px] font-black tracking-[0.2em] text-[#211936]/60">
//               TURN UP THE VOLUME FOR THE FULL EXPERIENCE
//             </p>
//           )}
//         </div>

//         {/* Success message */}
//         <div
//           ref={messageRef}
//           className="relative z-40 mt-10 text-center opacity-0"
//         >
//           <p className="mb-3 text-xs font-black tracking-[0.3em]">
//             <Sparkles className="mr-2 inline" size={15} />
//             YOU JUST UNLEASHED
//           </p>

//           <h3 className="font-['Anton'] text-4xl uppercase sm:text-6xl">
//             PSHHH! THAT'S THE
//             <br />
//             <span style={{ color: selectedFlavour.accent }}>
//               GULLY POP!
//             </span>
//           </h3>

//           <p className="mt-3 text-sm font-bold tracking-widest">
//             {selectedFlavour.tagline}
//           </p>

//           <div className="mt-7 flex flex-wrap justify-center gap-3">
//             <a
//               href={`/shop/${selectedFlavour.slug}`}
//               className="inline-flex items-center gap-2 rounded-full bg-[#211936] px-7 py-3 text-xs font-black tracking-widest text-white transition hover:scale-105 hover:bg-[#6437A8]"
//             >
//               SHOP THIS FLAVOUR
//               <Zap size={16} />
//             </a>

//             <button
//               type="button"
//               onClick={resetCrack}
//               className="inline-flex items-center gap-2 rounded-full border-2 border-[#211936] px-7 py-3 text-xs font-black tracking-widest text-[#211936] transition hover:bg-[#211936] hover:text-white"
//             >
//               <RotateCcw size={15} />
//               CRACK AGAIN
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default CrackTheCan;



import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  Zap,
  RotateCcw,
} from "lucide-react";

import berryLabel from "../assets/labels/berry-bomb.png";
import limeLabel from "../assets/labels/lime-shock.png";
import orangeLabel from "../assets/labels/orange-riot.png";
import mangoLabel from "../assets/labels/mango-mad.png";

import SodaCanScene from "../components/3d/SodaCanScene";

gsap.registerPlugin(ScrollTrigger);

const flavours = [
  {
    id: "berry",
    name: "Berry Bomb",
    shortName: "BERRY",
    tagline: "BERRY LOUD. BERRY BOLD.",
    description: "A berry blast that refuses to stay quiet.",
    color: "#6437A8",
    accent: "#D8B7FF",
    sectionColor: "#A978E8",
    label: berryLabel,
    splash: "/images/flavours/berry-splash.png",
    slug: "berry-bomb",
  },
  {
    id: "lime",
    name: "Lime Shock",
    shortName: "LIME",
    tagline: "SOUR FACE. GOOD VIBES.",
    description: "A zesty hit that brings the shock factor.",
    color: "#83B936",
    accent: "#D5F36B",
    sectionColor: "#B9E86B",
    label: limeLabel,
    splash: "/images/flavours/lime-splash2.webp",
    slug: "lime-shock",
  },
  {
    id: "orange",
    name: "Orange Riot",
    shortName: "ORANGE",
    tagline: "CITRUS WITH ATTITUDE.",
    description: "A citrus explosion with a rebellious side.",
    color: "#F47732",
    accent: "#FFD08A",
    sectionColor: "#F47732",
    label: orangeLabel,
    splash: "/images/flavours/orange-splash.webp",
    slug: "orange-riot",
  },
  {
    id: "mango",
    name: "Mango Mad",
    shortName: "MANGO",
    tagline: "SWEET. BOLD. UNFILTERED.",
    description: "A tropical mango madness in every pop.",
    color: "#E8AD35",
    accent: "#FFE49A",
    sectionColor: "#F5C85B",
    label: mangoLabel,
    splash: "/images/flavours/mango-splash.webp",
    slug: "mango-mad",
  },
];

function CrackTheCan() {
  const [selectedFlavour, setSelectedFlavour] = useState(flavours[0]);
  const [isCracked, setIsCracked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const [spinTrigger, setSpinTrigger] = useState(0);

  const sectionRef = useRef(null);
  const canRef = useRef(null);
  const splashRef = useRef(null);
  const burstRef = useRef(null);
  const glowRef = useRef(null);
  const bubblesRef = useRef(null);
  const messageRef = useRef(null);
  const sparksRef = useRef(null);
  const timelineRef = useRef(null);

  const previousFlavourRef = useRef(flavours[0].id);

  const flavourWords = selectedFlavour.name.split(" ");

  // Entrance animation
  useEffect(() => {
    const playEntranceAnimation = () => {
      if (!canRef.current) return;

      gsap.killTweensOf(canRef.current);

      gsap.fromTo(
        canRef.current,
        {
          autoAlpha: 0,
          y: 45,
          scale: 0.8,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      onEnter: playEntranceAnimation,
      onEnterBack: playEntranceAnimation,
    });

    return () => {
      trigger.kill();
      timelineRef.current?.kill();
      gsap.killTweensOf(canRef.current);
    };
  }, []);

  // Smooth transition when switching flavours
  useEffect(() => {
    if (previousFlavourRef.current === selectedFlavour.id) {
      return;
    }

    previousFlavourRef.current = selectedFlavour.id;

    gsap.killTweensOf(canRef.current);

    gsap.fromTo(
      canRef.current,
      {
        autoAlpha: 0.5,
        scale: 0.85,
        y: 20,
      },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      }
    );
  }, [selectedFlavour]);

  // Pop and fizz sound
  const playPopSound = () => {
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const audioContext = new AudioContextClass();
      const now = audioContext.currentTime;

      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      // Deep pop
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(180, now);

      oscillator.frequency.exponentialRampToValueAtTime(
        45,
        now + 0.16
      );

      gain.gain.setValueAtTime(0.5, now);

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.2
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.2);

      // Fizzy carbonation sound
      const bufferSize = Math.floor(
        audioContext.sampleRate * 0.35
      );

      const buffer = audioContext.createBuffer(
        1,
        bufferSize,
        audioContext.sampleRate
      );

      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = audioContext.createBufferSource();
      const filter = audioContext.createBiquadFilter();
      const fizzGain = audioContext.createGain();

      noise.buffer = buffer;

      filter.type = "highpass";
      filter.frequency.value = 1800;

      fizzGain.gain.setValueAtTime(0.001, now);

      fizzGain.gain.linearRampToValueAtTime(
        0.18,
        now + 0.04
      );

      fizzGain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.35
      );

      noise.connect(filter);
      filter.connect(fizzGain);
      fizzGain.connect(audioContext.destination);

      noise.start(now);
      noise.stop(now + 0.35);

      noise.onended = () => audioContext.close();
    } catch (error) {
      console.warn("Audio unavailable:", error);
    }
  };

  // Reset all visual elements
  const resetElements = () => {
    if (canRef.current) {
      gsap.set(canRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        autoAlpha: 1,
      });
    }

    const otherElements = [
      splashRef.current,
      burstRef.current,
      glowRef.current,
      messageRef.current,
      ...(sparksRef.current?.children || []),
      ...(bubblesRef.current?.children || []),
    ].filter(Boolean);

    gsap.set(otherElements, {
      clearProps: "all",
    });
  };

  // Select flavour
  const selectFlavour = (flavour) => {
    if (isAnimating) return;

    timelineRef.current?.kill();
    gsap.killTweensOf(canRef.current);

    setIsCracked(false);
    setSelectedFlavour(flavour);

    resetElements();
  };

  // Crack the can
  const handleCrack = () => {
    if (isAnimating || isCracked) return;

    setIsAnimating(true);
    playPopSound();

    setSpinTrigger((previous) => previous + 1);

    const bubbles = bubblesRef.current?.children || [];
    const sparks = sparksRef.current?.children || [];

    timelineRef.current?.kill();
    resetElements();

    const tl = gsap.timeline({
      onComplete: () => {
        setIsCracked(true);
        setIsAnimating(false);
      },
    });

    timelineRef.current = tl;

    // 1. Can shakes
    tl.to(canRef.current, {
      x: -9,
      duration: 0.08,
    })
      .to(canRef.current, {
        x: 9,
        duration: 0.08,
      })
      .to(canRef.current, {
        x: -6,
        duration: 0.08,
      })
      .to(canRef.current, {
        x: 6,
        duration: 0.08,
      })
      .to(canRef.current, {
        x: 0,
        duration: 0.1,
      });

    // 2. Can lifts
    tl.to(
      canRef.current,
      {
        y: -35,
        scale: 1.08,
        duration: 0.65,
        ease: "power2.out",
      },
      "-=0.1"
    ).to(canRef.current, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "bounce.out",
    });

    // 3. Splash animation
    tl.fromTo(
      splashRef.current,
      {
        opacity: 0,
        scale: 0.3,
        rotation: -15,
      },
      {
        opacity: 0.95,
        scale: 1.25,
        rotation: 0,
        duration: 0.65,
        ease: "back.out(1.5)",
      },
      "-=0.65"
    );

    // 4. Glow
    tl.to(
      glowRef.current,
      {
        opacity: 0.85,
        scale: 1.4,
        duration: 0.2,
      },
      "-=0.6"
    ).to(glowRef.current, {
      opacity: 0,
      scale: 1.9,
      duration: 0.6,
    });

    // 5. Explosion ring
    tl.to(
      burstRef.current,
      {
        opacity: 0.9,
        scale: 2.5,
        duration: 0.65,
        ease: "power2.out",
      },
      "-=0.8"
    ).to(
      burstRef.current,
      {
        opacity: 0,
        duration: 0.3,
      },
      "-=0.2"
    );

    // 6. Bubbles
    tl.to(
      bubbles,
      {
        opacity: 1,
        x: (index) =>
          (index % 2 === 0 ? 1 : -1) *
          (30 + (index % 4) * 18),
        y: (index) => -90 - (index % 5) * 25,
        scale: 1.5,
        stagger: 0.025,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.8"
    );

    // 7. Sparks
    tl.to(
      sparks,
      {
        opacity: 1,
        scale: 1.4,
        rotation: 35,
        stagger: 0.07,
        duration: 0.4,
        ease: "back.out(2)",
      },
      "-=0.75"
    );

    // 8. Final message
    tl.to(
      messageRef.current,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.3"
    );
  };

  // Replay animation
  const resetCrack = () => {
    timelineRef.current?.kill();

    setIsCracked(false);
    setIsAnimating(false);

    resetElements();

    setSpinTrigger((previous) => previous + 1);
  };

  return (
    <section
      id="order"
      ref={sectionRef}
      style={{
        backgroundColor: selectedFlavour.sectionColor,
        transition: "background-color 0.5s ease",
      }}
      className="relative overflow-hidden px-4 pb-20 pt-24 text-[#211936] sm:px-8 sm:pb-24 sm:pt-28 lg:px-16 lg:pt-32"
    >
      <div className="relative mx-auto max-w-7xl">

        {/* Intro */}
        <div className="text-center">
          <p className="text-xs font-black tracking-[0.3em] sm:text-sm">
            <Sparkles className="mr-2 inline" size={16} />
            THE GULLY POP EXPERIENCE
          </p>

          <p className="mt-3 text-xs font-bold tracking-[0.15em] text-[#211936]/60 sm:text-sm">
            PICK YOUR FLAVOUR. MAKE SOME NOISE.
          </p>
        </div>

        {/* Flavour selector */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {flavours.map((flavour) => {
            const isSelected =
              selectedFlavour.id === flavour.id;

            return (
              <button
                key={flavour.id}
                type="button"
                onClick={() => selectFlavour(flavour)}
                disabled={isAnimating}
                aria-pressed={isSelected}
                className={`rounded-full border-2 px-4 py-2.5 text-[10px] font-black tracking-widest transition-all duration-200 sm:px-5 sm:py-3 sm:text-xs disabled:cursor-not-allowed disabled:opacity-60 ${
                  isSelected
                    ? "scale-105 border-[#211936] bg-[#211936] text-white shadow-lg"
                    : "border-[#211936]/30 bg-transparent text-[#211936] hover:border-[#211936] hover:bg-white/20"
                }`}
              >
                {flavour.shortName}
                {isSelected && (
                  <span className="ml-2">✓</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Product name and 3D can */}
        <div
          className="relative mx-auto mt-8 flex min-h-[420px] max-w-5xl items-center justify-center overflow-hidden sm:mt-10 sm:min-h-[540px]"
          style={{ perspective: "1000px" }}
        >
          {/* Responsive flavour name behind can */}
          {/* Responsive flavour name behind can */}
<div
  aria-hidden="true"
  className="
    pointer-events-none
    absolute inset-0 z-20
    flex flex-col items-center justify-center
    text-center
    font-['Anton'] uppercase
    leading-[0.76]
    text-[#FFF2D9]

    text-[5.5rem]
    min-[375px]:text-[6rem]
    min-[430px]:text-[6.5rem]
    sm:text-[rem]
    md:text-[7rem]
    lg:text-[9rem]
    xl:text-[11rem]
    2xl:text-[13rem]
  "
  style={{
    letterSpacing: "-0.035em",
    textShadow: "0 5px 0 rgba(33,25,54,0.08)",
  }}
>
  {flavourWords.map((word, index) => (
    <span
      key={`${selectedFlavour.id}-${index}`}
      className="whitespace-nowrap"
    >
      {word}
    </span>
  ))}
</div>

          {/* Splash */}
          <img
            ref={splashRef}
            src={selectedFlavour.splash}
            alt=""
            className="pointer-events-none absolute z-10 h-[90%] w-full object-contain opacity-0"
          />

          {/* Glow */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute z-10 h-64 w-64 rounded-full bg-white opacity-0 blur-3xl"
          />

          {/* Explosion ring */}
          <div
            ref={burstRef}
            className="pointer-events-none absolute z-10 h-40 w-40 rounded-full border-[6px] border-white opacity-0 sm:h-52 sm:w-52"
          />

          {/* Bubbles */}
          <div
            ref={bubblesRef}
            className="pointer-events-none absolute inset-0 z-20"
          >
            {Array.from({ length: 24 }).map((_, index) => (
              <span
                key={index}
                className="absolute bottom-[25%] rounded-full border-2 border-white/80 bg-white/30 opacity-0"
                style={{
                  left: `${5 + ((index * 17) % 90)}%`,
                  width: `${7 + (index % 3) * 5}px`,
                  height: `${7 + (index % 3) * 5}px`,
                }}
              />
            ))}
          </div>

          {/* 3D Soda Can */}
          <div
            ref={canRef}
            className="relative z-30 h-[340px] w-[155px] sm:h-[520px] sm:w-[340px]"
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            <SodaCanScene
              color={selectedFlavour.color}
              labelTextureUrl={selectedFlavour.label}
              rotationSpeed={1.2}
              spinTrigger={spinTrigger}
            />
          </div>

          {/* Sparks */}
          <div
            ref={sparksRef}
            className="pointer-events-none absolute inset-0 z-40"
          >
            <Sparkles
              className="absolute left-[12%] top-[22%] text-white opacity-0"
              size={38}
            />

            <Zap
              className="absolute right-[12%] top-[25%] opacity-0"
              color={selectedFlavour.accent}
              size={40}
            />

            <Sparkles
              className="absolute bottom-[18%] left-[17%] text-white opacity-0"
              size={30}
            />

            <Zap
              className="absolute bottom-[20%] right-[15%] text-white opacity-0"
              color="#FFF2D9"
              size={32}
            />
          </div>
        </div>

        {/* Flavour details and button */}
        <div className="relative z-40 mt-1 text-center">
          <h3 className="font-['Anton'] text-2xl uppercase tracking-wide sm:text-3xl">
            {selectedFlavour.tagline}
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-[#211936]/75 sm:text-base">
            {selectedFlavour.description}
          </p>

          <button
            type="button"
            onClick={handleCrack}
            disabled={isAnimating || isCracked}
            className="mt-7 rounded-full bg-[#211936] px-10 py-4 text-sm font-black tracking-[0.2em] text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#6437A8] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnimating
              ? "CRACKING..."
              : isCracked
                ? "IT'S POPPED!"
                : "CRACK IT!"}

            <span className="ml-3">↗</span>
          </button>

          {!isCracked && (
            <p className="mt-4 text-[10px] font-black tracking-[0.2em] text-[#211936]/60">
              TURN UP THE VOLUME FOR THE FULL EXPERIENCE
            </p>
          )}
        </div>

        {/* Success message */}
        <div
          ref={messageRef}
          className="relative z-40 mt-10 text-center opacity-0"
        >
          <p className="mb-3 text-xs font-black tracking-[0.3em]">
            <Sparkles className="mr-2 inline" size={15} />
            YOU JUST UNLEASHED
          </p>

          <h3 className="font-['Anton'] text-4xl uppercase sm:text-6xl">
            PSHHH! THAT'S THE
            <br />
            <span style={{ color: selectedFlavour.accent }}>
              GULLY POP!
            </span>
          </h3>

          <p className="mt-3 text-sm font-bold tracking-widest">
            {selectedFlavour.tagline}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={`/shop/${selectedFlavour.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#211936] px-7 py-3 text-xs font-black tracking-widest text-white transition hover:scale-105 hover:bg-[#6437A8]"
            >
              SHOP THIS FLAVOUR
              <Zap size={16} />
            </a>

            <button
              type="button"
              onClick={resetCrack}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#211936] px-7 py-3 text-xs font-black tracking-widest text-[#211936] transition hover:bg-[#211936] hover:text-white"
            >
              <RotateCcw size={15} />
              CRACK AGAIN
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CrackTheCan;
