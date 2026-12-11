
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { gsap } from "gsap";

function FlavourCard({ flavour }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);

  const cardRef = useRef(null);
  const canRef = useRef(null);
  const liquidRef = useRef(null);
  const splashRef = useRef(null);
  const fruitsRef = useRef(null);
  const infoRef = useRef(null);
  const bubblesRef = useRef(null);
  const timelineRef = useRef(null);

  const isActive = isHovered || isTapped;

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    const ctx = gsap.context(() => {
      const can = canRef.current;
      const liquid = liquidRef.current;
      const splash = splashRef.current;
      const fruits = fruitsRef.current;
      const info = infoRef.current;
      const bubbles = bubblesRef.current?.children;

      // Initial states
      gsap.set(liquid, { height: "0%" });

      gsap.set(info, {
        opacity: 0,
        y: 25,
      });

      gsap.set(splash, {
        autoAlpha: 0,
        scale: 0.2,
        rotation: -35,
        xPercent: -50,
        yPercent: -50,
        transformOrigin: "center center",
      });

      gsap.set(fruits, {
        autoAlpha: 0,
        scale: 0.2,
        rotation: -35,
        x: 70,
        y: 40,
        transformOrigin: "center center",
      });

      gsap.set(bubbles || [], {
        opacity: 0,
        y: 0,
      });

      const tl = gsap.timeline({
        paused: true,
      });

      // 1. CAN SHAKE
      tl.to(can, {
        rotation: -7,
        x: -5,
        duration: 0.09,
        ease: "power1.in",
      })
        .to(can, {
          rotation: 8,
          x: 5,
          duration: 0.09,
        })
        .to(can, {
          rotation: -4,
          x: -3,
          duration: 0.09,
        })
        .to(can, {
          rotation: 0,
          x: 0,
          duration: 0.2,
          ease: "elastic.out(1, 0.4)",
        });

      // 2. SODA SPLASH ENTRANCE
      tl.fromTo(
        splash,
        {
          autoAlpha: 0,
          scale: 0.2,
          rotation: -35,
        },
        {
          autoAlpha: 1,
          scale: 1.1,
          rotation: 0,
          duration: 0.65,
          ease: "back.out(2)",
          immediateRender: false,
        },
        "-=0.1"
      );

      // 3. FRUIT IMAGE ENTRANCE
      tl.fromTo(
        fruits,
        {
          autoAlpha: 0,
          scale: 0.2,
          rotation: -35,
          x: 70,
          y: 40,
        },
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          x: 0,
          y: -15,
          duration: 0.7,
          ease: "back.out(2)",
          immediateRender: false,
        },
        "-=0.3"
      );

      // 4. SPLASH EXPANSION
      tl.to(
        splash,
        {
          scale: 1.3,
          autoAlpha: 0.8,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.2"
      );

      // 5. LIQUID RISE
      tl.addLabel("liquidStart");

      tl.to(
        liquid,
        {
          height: "100%",
          duration: 2.2,
          ease: "power2.out",
        },
        "liquidStart"
      );

      // 6. INFORMATION REVEAL AT HALF LIQUID
      tl.to(
        info,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        "liquidStart+=1.1"
      );

      // 7. BUBBLES RISE
      if (bubbles?.length) {
        tl.to(
          bubbles,
          {
            opacity: 0.85,
            y: -100,
            stagger: 0.13,
            duration: 1.1,
            ease: "power1.out",
          },
          "liquidStart+=0.3"
        );
      }

      timelineRef.current = tl;
    }, card);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, []);

  // PLAY / REVERSE ANIMATION
  useEffect(() => {
    const timeline = timelineRef.current;

    if (!timeline) return;

    if (isActive) {
      timeline.play();
    } else {
      timeline.reverse();
    }
  }, [isActive]);

  // TOUCHSCREEN SUPPORT
  const handleCardClick = () => {
    if (window.matchMedia("(hover: none)").matches) {
      setIsTapped((previous) => !previous);
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      className="group relative isolate h-[480px] cursor-pointer overflow-hidden rounded-2xl p-5 shadow-xl transition-shadow duration-500 hover:shadow-2xl sm:h-[520px] sm:p-6"
      style={{
        backgroundColor: flavour.color,
      }}
      aria-label={`${flavour.name} interactive flavour card`}
    >
      {/* BACKGROUND GLOW */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${flavour.accent}, transparent 70%)`,
        }}
      />

      {/* RISING SODA LIQUID */}
      <div
        ref={liquidRef}
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-full overflow-hidden"
        style={{
          height: "0%",
          background: `linear-gradient(to top, ${flavour.color}, ${flavour.accent})`,
          borderTop: `2px solid ${flavour.accent}`,
          borderRadius: "48% 48% 0 0 / 5% 5% 0 0",
        }}
      >
        {/* LIQUID SURFACE */}
        <div
          className="soda-wave absolute -top-5 left-[-10%] h-10 w-[120%] rounded-[50%]"
          style={{
            backgroundColor: flavour.accent,
          }}
        />

        {/* CARBONATION BUBBLES */}
        <div
          ref={bubblesRef}
          className="absolute inset-0 overflow-hidden"
        >
          {[...Array(12)].map((_, index) => (
            <span
              key={index}
              className="absolute bottom-0 rounded-full border border-white/60 bg-white/20"
              style={{
                left: `${7 + index * 8}%`,
                width: `${5 + (index % 3) * 3}px`,
                height: `${5 + (index % 3) * 3}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* FLAVOUR SPLASH IMAGE */}
      <img
        ref={splashRef}
        src={flavour.splashImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] z-10 w-[125%] max-w-none object-contain"
      />

      {/* FLAVOUR FRUIT IMAGE */}
      <img
        ref={fruitsRef}
        src={flavour.fruitImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[24%] z-30 w-[48%] object-contain drop-shadow-xl"
      />

      {/* CARD HEADER */}
      <div className="relative z-20 flex items-center justify-between">
        <span className="rounded-full border border-white/40 px-3 py-1 text-[9px] font-black tracking-widest text-white">
          GULLY POP!
        </span>

        <span className="text-[10px] font-bold tracking-wider text-white">
          0{flavour.id} / 04
        </span>
      </div>

      {/* CAN IMAGE */}
      <div className="relative z-20 flex h-[265px] items-center justify-center">
        <img
          ref={canRef}
          src={flavour.image}
          alt={`${flavour.name} soda can`}
          loading="lazy"
          className="h-60 w-full object-contain drop-shadow-2xl sm:h-64"
        />

        {!isActive && (
          <div className="absolute bottom-1 flex items-center gap-1 rounded-full bg-[#211936]/80 px-3 py-2 text-[9px] font-bold tracking-wider text-white backdrop-blur-sm">
            <Sparkles size={12} />
            HOVER TO POP
          </div>
        )}
      </div>

      {/* NORMAL FLAVOUR DETAILS */}
      <div className="relative z-20">
        <p className="mb-2 text-[9px] font-black tracking-[0.2em] text-white/90">
          {flavour.tagline}
        </p>

        <h3 className="font-['Anton'] text-3xl uppercase text-white sm:text-4xl">
          {flavour.name}
        </h3>
      </div>

      {/* FLAVOUR INFORMATION REVEAL */}
      <div
        ref={infoRef}
        className="absolute bottom-5 left-5 right-5 z-40 rounded-xl border border-white/30 bg-[#211936]/90 p-4 opacity-0 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6"
      >
        <p className="mb-2 text-[10px] font-black tracking-[0.2em] text-[#D5F36B]">
          WHAT'S THE VIBE?
        </p>

        <h4 className="font-['Anton'] text-2xl uppercase text-white">
          {flavour.name}
        </h4>

        <p className="mt-2 text-xs leading-5 text-white/80">
          {flavour.description}
        </p>

        <p className="mt-3 text-[9px] font-bold tracking-widest text-white">
          FLAVOUR NOTES: {flavour.fruit}
        </p>
      </div>

      {/* INTERACTION INDICATOR */}
      <div className="absolute bottom-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#211936] transition-transform group-hover:rotate-45">
        <ArrowUpRight size={20} />
      </div>
    </article>
  );
}

export default FlavourCard;



// import { useEffect, useRef, useState } from "react";
// import { ArrowUpRight, Sparkles } from "lucide-react";
// import { gsap } from "gsap";

// function FlavourCard({ flavour }) {
//   const [isHovered, setIsHovered] = useState(false);
//   const [isTapped, setIsTapped] = useState(false);

//   const cardRef = useRef(null);
//   const canRef = useRef(null);
//   const liquidRef = useRef(null);
//   const splashRef = useRef(null);
//   const fruitsRef = useRef(null);
//   const infoRef = useRef(null);
//   const bubblesRef = useRef(null);
//   const timelineRef = useRef(null);

//   const isBerry = flavour.id === 1;
//   const isActive = isHovered || isTapped;

//   // Create the animation only once
//   useEffect(() => {
//     const card = cardRef.current;
//     const can = canRef.current;
//     const liquid = liquidRef.current;
//     const splash = splashRef.current;
//     const fruits = fruitsRef.current;
//     const info = infoRef.current;
//     const bubbles = bubblesRef.current;

//     if (!card || !can || !liquid || !info) return;

//     const ctx = gsap.context(() => {
//       // Initial states
//       gsap.set(liquid, { height: "0%" });
//       gsap.set(info, { opacity: 0, y: 25 });

//       if (isBerry) {
//         gsap.set(splash, {
//           scale: 0.45,
//           opacity: 0,
//           rotation: -12,
//         });

//         gsap.set(fruits, {
//           scale: 0.5,
//           opacity: 0,
//           rotation: -15,
//         });
//       }

//       gsap.set(bubbles?.children || [], {
//         opacity: 0,
//         y: 0,
//       });

//       const tl = gsap.timeline({ paused: true });

//       // 1. Can shake and pop
//       tl.to(can, {
//         rotation: -7,
//         x: -5,
//         duration: 0.09,
//         ease: "power1.in",
//       })
//         .to(can, {
//           rotation: 8,
//           x: 5,
//           duration: 0.09,
//         })
//         .to(can, {
//           rotation: -4,
//           x: -3,
//           duration: 0.09,
//         })
//         .to(can, {
//           rotation: 0,
//           x: 0,
//           duration: 0.2,
//           ease: "elastic.out(1, 0.4)",
//         });

//       // 2. Realistic Berry Bomb splash
//       if (isBerry) {
//         tl.to(
//           splash,
//           {
//             scale: 1.15,
//             opacity: 1,
//             rotation: 0,
//             duration: 0.45,
//             ease: "back.out(1.7)",
//           },
//           "-=0.1"
//         );

//         tl.to(
//           fruits,
//           {
//             scale: 1,
//             opacity: 1,
//             rotation: 0,
//             duration: 0.5,
//             ease: "back.out(1.5)",
//           },
//           "-=0.25"
//         );

//         // Fruit burst movement
//         tl.to(
//           fruits,
//           {
//             y: -18,
//             duration: 0.5,
//             ease: "power1.out",
//           },
//           "<"
//         );

//         // Splash fades while liquid rises
//         tl.to(
//           splash,
//           {
//             scale: 1.35,
//             opacity: 0.65,
//             duration: 0.8,
//             ease: "power1.out",
//           },
//           "-=0.25"
//         );
//       }

//       // 3. Liquid starts rising
//       tl.addLabel("liquidStart");

//       tl.to(
//         liquid,
//         {
//           height: "100%",
//           duration: 2.2,
//           ease: "power2.out",
//         },
//         "liquidStart"
//       );

//       // 4. Information appears exactly halfway through liquid rise
//       tl.to(
//         info,
//         {
//           opacity: 1,
//           y: 0,
//           duration: 0.5,
//           ease: "power2.out",
//         },
//         "liquidStart+=1.1"
//       );

//       // 5. Bubbles float upwards
//       if (bubbles) {
//         tl.to(
//           bubbles.children,
//           {
//             opacity: 0.85,
//             y: -100,
//             stagger: 0.13,
//             duration: 1.1,
//             ease: "power1.out",
//           },
//           "liquidStart+=0.3"
//         );
//       }

//       timelineRef.current = tl;
//     }, card);

//     return () => {
//       timelineRef.current = null;
//       ctx.revert();
//     };
//   }, [isBerry]);

//   // Play or reverse the existing timeline
//   useEffect(() => {
//     const timeline = timelineRef.current;

//     if (!timeline) return;

//     if (isActive) {
//       timeline.play();
//     } else {
//       timeline.reverse();
//     }
//   }, [isActive]);

//   // Touchscreen support
//   const handleCardClick = () => {
//     if (window.matchMedia("(hover: none)").matches) {
//       setIsTapped((previous) => !previous);
//     }
//   };

//   return (
//     <article
//       ref={cardRef}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       onClick={handleCardClick}
//       className="group relative isolate h-[480px] cursor-pointer overflow-hidden rounded-2xl p-5 shadow-xl transition-shadow duration-500 hover:shadow-2xl sm:h-[520px] sm:p-6"
//       style={{
//   backgroundColor: flavour.color,
// }}
//       aria-label={`${flavour.name} interactive flavour card`}
//     >
//       {/* Background glow */}
//       <div
//         className="pointer-events-none absolute inset-0 -z-10 opacity-40 blur-3xl"
//         style={{
//           background: `radial-gradient(circle, ${flavour.accent}, transparent 70%)`,
//         }}
//       />

//       {/* Rising soda liquid */}
//       <div
//         ref={liquidRef}
//         className="pointer-events-none absolute bottom-0 left-0 z-0 w-full overflow-hidden"
//         style={{
//           height: "0%",
//           background: `linear-gradient(to top, ${flavour.color}, ${flavour.accent})`,
//           borderTop: `2px solid ${flavour.accent}`,
//           borderRadius: "48% 48% 0 0 / 5% 5% 0 0",
//         }}
//       >
//         {/* Liquid surface */}
//         <div
//           className="soda-wave absolute -top-5 left-[-10%] h-10 w-[120%] rounded-[50%]"
//           style={{
//             backgroundColor: flavour.accent,
//           }}
//         />

//         {/* Carbonation bubbles */}
//         <div
//           ref={bubblesRef}
//           className="absolute inset-0 overflow-hidden"
//         >
//           {[...Array(12)].map((_, index) => (
//             <span
//               key={index}
//               className="absolute bottom-0 rounded-full border border-white/60 bg-white/20"
//               style={{
//                 left: `${7 + index * 8}%`,
//                 width: `${5 + (index % 3) * 3}px`,
//                 height: `${5 + (index % 3) * 3}px`,
//               }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Berry Bomb splash image */}
//       {isBerry && (
//         <img
//           ref={splashRef}
//           src="/images/flavours/berry-splash.png"
//           alt=""
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-[42%] z-10 w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
//         />
//       )}

//       {/* Floating blueberry cluster */}
//       {isBerry && (
//         <img
//           ref={fruitsRef}
//           src="/images/flavours/berry-fruits.png"
//           alt=""
//           aria-hidden="true"
//           className="pointer-events-none absolute right-[-12%] top-[24%] z-30 w-[48%] object-contain drop-shadow-xl"
//         />
//       )}

//       {/* Card header */}
//       <div className="relative z-20 flex items-center justify-between">
//         <span className="rounded-full border border-white/40 px-3 py-1 text-[9px] font-black tracking-widest text-white">
//           GULLY POP!
//         </span>

//         <span className="text-[10px] font-bold tracking-wider text-white">
//           0{flavour.id} / 04
//         </span>
//       </div>

//       {/* Can image */}
//       <div className="relative z-20 flex h-[265px] items-center justify-center">
//         <img
//           ref={canRef}
//           src={flavour.image}
//           alt={`${flavour.name} soda can`}
//           loading="lazy"
//           className="h-60 w-full object-contain drop-shadow-2xl sm:h-64"
//         />

//         {!isActive && (
//           <div className="absolute bottom-1 flex items-center gap-1 rounded-full bg-[#211936]/80 px-3 py-2 text-[9px] font-bold tracking-wider text-white backdrop-blur-sm">
//             <Sparkles size={12} />
//             HOVER TO POP
//           </div>
//         )}
//       </div>

//       {/* Normal flavour details */}
//       <div className="relative z-20">
//         <p className="mb-2 text-[9px] font-black tracking-[0.2em] text-white/90">
//           {flavour.tagline}
//         </p>

//         <h3 className="font-['Anton'] text-3xl uppercase text-white sm:text-4xl">
//           {flavour.name}
//         </h3>
//       </div>

//       {/* Flavour information reveal */}
//       <div
//         ref={infoRef}
//         className="absolute bottom-5 left-5 right-5 z-40 rounded-xl border border-white/30 bg-[#211936]/90 p-4 opacity-0 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6"
//       >
//         <p className="mb-2 text-[10px] font-black tracking-[0.2em] text-[#D5F36B]">
//           WHAT'S THE VIBE?
//         </p>

//         <h4 className="font-['Anton'] text-2xl uppercase text-white">
//           {flavour.name}
//         </h4>

//         <p className="mt-2 text-xs leading-5 text-white/80">
//           {flavour.description}
//         </p>

//         <p className="mt-3 text-[9px] font-bold tracking-widest text-white">
//           FLAVOUR NOTES: {flavour.fruit}
//         </p>
//       </div>

//       {/* Interaction indicator */}
//       <div className="absolute bottom-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#211936] transition-transform group-hover:rotate-45">
//         <ArrowUpRight size={20} />
//       </div>
//     </article>
//   );
// }

// export default FlavourCard;
