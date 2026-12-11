import { ArrowUpRight, Zap, Star } from "lucide-react";

function BrandStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#211936] px-5 py-20 text-white sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Top label */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D5F36B]" />
          <p className="text-xs font-black tracking-[0.3em] text-[#D5F36B]">
            THIS IS GULLY CULTURE
          </p>
          <span className="h-px w-12 bg-white/30" />
          <p className="text-xs font-bold tracking-widest text-white/40">
            GULLY POP ORIGINAL
          </p>
        </div>

        {/* Main poster headline */}
        <div className="relative mb-12">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-white/50 sm:text-sm">
            NOT JUST A DRINK. IT'S AN ATTITUDE.
          </p>

          <h2 className="font-['Anton'] text-[clamp(3.8rem,10vw,9rem)] uppercase leading-[0.85] tracking-tight">
            BORN IN THE
            <br />
            <span className="text-[#F47732]">GULLY.</span>
            <span className="ml-3 text-[#D5F36B]">POP!</span>
          </h2>
        </div>

        {/* Campaign photograph */}
        <div className="relative mx-auto max-w-[850px]">
          <div className="relative overflow-hidden border-[5px] border-white/10 bg-[#33234E] shadow-2xl">
            <img
              src="/images/gully-story-campaign.png"
              alt="GULLY POP Berry Bomb street culture campaign"
              className="block h-auto w-full object-cover"
            />

            {/* Top corner label */}
            <div className="absolute left-4 top-4 -rotate-3 bg-[#D5F36B] px-4 py-2 text-[10px] font-black tracking-widest text-[#211936] sm:left-7 sm:top-7 sm:text-xs">
              NO BORING VIBES!
            </div>

            {/* Bottom corner label */}
            <div className="absolute bottom-4 right-4 rotate-3 bg-[#F47732] px-4 py-2 text-[10px] font-black tracking-widest text-[#211936] sm:bottom-7 sm:right-7 sm:text-xs">
              POP YOUR VIBE
            </div>
          </div>

          {/* Side decorative text */}
          <div className="pointer-events-none absolute -left-4 top-1/2 hidden -translate-x-full -rotate-90 lg:block">
            <span className="text-xs font-black tracking-[0.4em] text-white/35">
              MADE FOR THE STREETS
            </span>
          </div>

          <div className="pointer-events-none absolute -right-4 top-1/2 hidden translate-x-full rotate-90 lg:block">
            <span className="text-xs font-black tracking-[0.4em] text-white/35">
              FOUR FLAVOURS
            </span>
          </div>
        </div>

        {/* Brand story */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 border-t border-white/20 pt-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="mb-3 text-xs font-black tracking-[0.25em] text-[#D5F36B]">
              THE STORY BEHIND THE POP
            </p>

            <h3 className="font-['Anton'] text-4xl uppercase leading-tight sm:text-5xl">
              THE STREETS
              <br />
              HAVE A <span className="text-[#F47732]">FLAVOUR.</span>
            </h3>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/70 sm:text-base">
              Every gully has a story. Every corner has its own vibe.
              GULLY POP takes inspiration from the colours, energy,
              creativity and unapologetic attitude of street culture.
            </p>

            <p className="mt-4 text-sm leading-8 text-white/70 sm:text-base">
              Different flavours. Different personalities. One rule —
              never be ordinary.
            </p>

            <div className="mt-6 inline-flex items-center gap-3 border-b-2 border-[#D5F36B] pb-2 text-xs font-black tracking-[0.2em] text-[#D5F36B]">
              POP YOUR VIBE
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>

        {/* Bottom brand strip */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-5 bg-[#F47732] px-6 py-6 text-[#211936] sm:px-10">
          <p className="font-['Anton'] text-2xl uppercase sm:text-4xl">
            BE LOUD. BE DIFFERENT. BE GULLY.
          </p>

          <div className="flex items-center gap-2">
            <Zap size={20} fill="currentColor" />
            <Star size={18} fill="currentColor" />
            <span className="text-xs font-black tracking-widest">
              GULLY POP®
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BrandStory;
