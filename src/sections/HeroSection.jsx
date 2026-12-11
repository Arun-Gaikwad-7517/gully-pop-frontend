import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { gsap } from "gsap";

import Button from "../components/Button";
import HeroSodaCanScene from "../components/3d/HeroSodaCanScene";

function HeroSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const cansRef = useRef(null);
  const glowRef = useRef(null);
  const topLabelRef = useRef(null);
  const bottomLabelRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const bubbles = gsap.utils.toArray(
          ".hero-bubble",
          sectionRef.current
        );

        const productVisual = cansRef.current?.querySelector(
          ".hero-3d-cans"
        );

        const badge = contentRef.current?.querySelector(
          ".hero-badge"
        );

        const titleLines = gsap.utils.toArray(
          ".hero-title-line",
          sectionRef.current
        );

        const description = contentRef.current?.querySelector(
          ".hero-description"
        );

        const buttons = contentRef.current?.querySelector(
          ".hero-buttons"
        );

        const tagline = contentRef.current?.querySelector(
          ".hero-tagline"
        );

        const labels = [
          topLabelRef.current,
          bottomLabelRef.current,
        ];

        // INITIAL STATES
        gsap.set(badge, {
          y: 25,
          autoAlpha: 0,
        });

        gsap.set(titleLines, {
          y: 75,
          rotationX: -35,
          autoAlpha: 0,
          transformPerspective: 700,
        });

        gsap.set(description, {
          y: 25,
          autoAlpha: 0,
        });

        gsap.set(buttons, {
          y: 25,
          autoAlpha: 0,
        });

        gsap.set(tagline, {
          y: 15,
          autoAlpha: 0,
        });

        gsap.set(labels, {
          scale: 0,
          autoAlpha: 0,
        });

        gsap.set(glowRef.current, {
          scale: 0.6,
          autoAlpha: 0,
        });

        // MAIN ANIMATION TIMELINE
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // 3D CAN VISUAL
        if (productVisual) {
          tl.fromTo(
            productVisual,
            {
              autoAlpha: 0,
              scale: 0.92,
            },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.6,
            },
            0
          );
        }

        // ENERGY GLOW
        tl.to(
          glowRef.current,
          {
            scale: 1.1,
            autoAlpha: 1,
            duration: 1.1,
            ease: "power2.out",
          },
          0.1
        );

        // BADGE
        tl.to(
          badge,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
          },
          1.0
        );

        // HEADLINE
        tl.to(
          titleLines,
          {
            y: 0,
            rotationX: 0,
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: "power4.out",
          },
          1.25
        );

        // FIZZ SPECIAL ANIMATION
        const fizz = sectionRef.current?.querySelector(
          ".hero-fizz"
        );

        if (fizz) {
          tl.fromTo(
            fizz,
            {
              scale: 0.45,
              rotation: -8,
            },
            {
              scale: 1,
              rotation: 0,
              duration: 0.65,
              ease: "back.out(2.2)",
            },
            1.8
          );
        }

        // DESCRIPTION
        tl.to(
          description,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
          },
          2.1
        );

        // CTA BUTTONS
        tl.to(
          buttons,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
          },
          2.4
        );

        // TAGLINE
        tl.to(
          tagline,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
          },
          2.65
        );

        // PROMOTIONAL STICKERS
        tl.to(
          labels,
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.18,
            ease: "back.out(2.2)",
          },
          2.9
        );

        // CONTINUOUS GLOW
        gsap.to(glowRef.current, {
          scale: 1.2,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 3.8,
        });

        // FLOATING TOP LABEL
        gsap.to(topLabelRef.current, {
          y: -8,
          rotation: 4,
          duration: 2,
          repeat: -1,
          yoyo: true,
          delay: 3.8,
          ease: "sine.inOut",
        });

        // FLOATING BOTTOM LABEL
        gsap.to(bottomLabelRef.current, {
          y: 7,
          rotation: -3,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          delay: 3.8,
          ease: "sine.inOut",
        });

        // BACKGROUND BUBBLES
        bubbles.forEach((bubble, index) => {
          gsap.to(bubble, {
            y: -45 - (index % 3) * 15,
            x: index % 2 === 0 ? 10 : -10,
            opacity: 0.15,
            duration: 2.5 + index * 0.4,
            repeat: -1,
            yoyo: true,
            delay: index * 0.25,
            ease: "sine.inOut",
          });
        });

        // CLEANUP
        return () => {
          tl.kill();

          gsap.killTweensOf([
            productVisual,
            glowRef.current,
            badge,
            ...titleLines,
            description,
            buttons,
            tagline,
            ...labels,
            ...bubbles,
          ]);
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#211936] px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12"
    >
      {/* BACKGROUND GLOWS */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#6437A8]/30 blur-[110px]" />

      <div className="pointer-events-none absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-[#F47732]/10 blur-[120px]" />

      {/* ANIMATED BUBBLES */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <span className="hero-bubble absolute left-[48%] top-[25%] h-3 w-3 rounded-full border border-[#D5F36B]/60" />

        <span className="hero-bubble absolute left-[55%] top-[70%] h-5 w-5 rounded-full border border-[#FFF2D9]/40" />

        <span className="hero-bubble absolute right-[8%] top-[25%] h-3 w-3 rounded-full bg-[#F47732]/50" />

        <span className="hero-bubble absolute right-[38%] top-[15%] h-2 w-2 rounded-full bg-[#D5F36B]/60" />

        <span className="hero-bubble absolute right-[15%] bottom-[15%] h-4 w-4 rounded-full border border-[#F47732]/60" />

        <span className="hero-bubble absolute left-[12%] bottom-[20%] h-3 w-3 rounded-full border border-[#D5F36B]/50" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-6">

        {/* LEFT CONTENT */}
        <div
          ref={contentRef}
          className="relative z-10 text-center lg:text-left"
        >
          {/* BADGE */}
          <div className="hero-badge mb-6 inline-flex items-center gap-2 rounded-full border border-[#D5F36B]/30 bg-[#6437A8]/20 px-4 py-2">
            <Sparkles
              size={15}
              className="text-[#D5F36B]"
            />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[#D5F36B] sm:text-xs">
              DESI SWAG. FIZZY TWIST.
            </span>
          </div>

          {/* HEADLINE */}
          <h1 className="font-['Anton'] text-5xl uppercase leading-[0.95] text-[#FFF2D9] sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl 2xl:text-9xl">
            <span className="hero-title-line block overflow-hidden">
              LIFE NEEDS
            </span>

            <span className="hero-title-line block overflow-hidden">
              A LITTLE
            </span>

            <span className="hero-title-line block overflow-hidden">
              <span className="hero-fizz inline-block origin-bottom text-[#F47732]">
                FIZZ.
              </span>
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="hero-description mx-auto mt-6 max-w-md text-sm leading-7 text-[#FFF2D9]/70 sm:text-base lg:mx-0">
            Forget boring drinks. Bring some street energy
            to your day with bold flavours and a whole lot
            of attitude.
          </p>

          {/* CTA BUTTONS */}
          <div className="hero-buttons mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <Button href="#flavours">
              EXPLORE FLAVOURS
              <ArrowUpRight size={18} className="ml-2" />
            </Button>

            <Button href="#story" variant="outline">
              OUR STORY
            </Button>
          </div>

          {/* TAGLINE */}
          <p className="hero-tagline mt-8 text-xs font-bold tracking-[0.3em] text-[#D5F36B]">
            POP YOUR VIBE.
          </p>
        </div>

        {/* RIGHT PRODUCT VISUAL */}
        <div
          ref={cansRef}
          className="relative mx-auto flex min-h-[390px] w-full max-w-xl items-center justify-center sm:min-h-[490px] lg:min-h-[600px] lg:max-w-none"
        >
          {/* ANIMATED ENERGY GLOW */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-[5%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(100,55,168,0.55),rgba(244,119,50,0.22)_45%,transparent_72%)] blur-3xl"
          />

          {/* ATMOSPHERIC GLOW */}
          <div className="pointer-events-none absolute inset-[15%] rounded-full bg-[#6437A8]/20 blur-[70px]" />

          {/* FOUR 3D CANS */}
          <div className="hero-3d-cans relative z-10 h-[360px] w-full max-w-[520px] sm:h-[470px] lg:h-[540px]">
            <HeroSodaCanScene />
          </div>

          {/* TOP FLOATING LABEL */}
          <div
            ref={topLabelRef}
            className="absolute right-0 top-[5%] z-30 rotate-6 rounded-md bg-[#D5F36B] px-3 py-2 shadow-xl sm:right-4 sm:px-5"
          >
            <span className="text-[9px] font-black text-[#211936] sm:text-xs">
              4 FLAVOURS. ONE GULLY.
            </span>
          </div>

          {/* BOTTOM FLOATING LABEL */}
          <div
            ref={bottomLabelRef}
            className="absolute bottom-[7%] left-0 z-30 -rotate-3 rounded-lg border border-white/20 bg-[#211936]/90 px-3 py-3 shadow-xl backdrop-blur-md sm:left-4 sm:px-5"
          >
            <span className="text-[9px] font-bold tracking-wider text-[#FFF2D9] sm:text-xs">
              BOLD FLAVOUR. STREET ATTITUDE.
            </span>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#flavours"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#FFF2D9]/60 transition-colors hover:text-[#D5F36B] sm:flex"
      >
        <span className="text-[10px] font-bold tracking-[0.25em]">
          SCROLL TO EXPLORE
        </span>

        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}

export default HeroSection;
