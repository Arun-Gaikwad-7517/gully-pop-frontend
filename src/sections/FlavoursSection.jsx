
import { Sparkles } from "lucide-react";
import { flavours } from "../data/flavours";
import FlavourCard from "../components/FlavourCard";

function FlavoursSection() {
  return (
    <section
      id="flavours"
      className="relative overflow-hidden bg-[#211936] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center sm:mb-16">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D5F36B]/30 bg-[#6437A8]/20 px-4 py-2">
            <Sparkles size={14} className="text-[#D5F36B]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[#D5F36B]">
              PICK YOUR VIBE
            </span>
          </div>

          <h2 className="font-['Anton'] text-4xl uppercase leading-tight text-[#FFF2D9] sm:text-6xl lg:text-7xl">
            MEET THE
            <span className="text-[#F47732]"> FLAVOUR GANG.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#FFF2D9]/60 sm:text-base">
            Four flavours. Four personalities. One crazy GULLY.
            Which one matches your vibe?
          </p>
        </div>

        {/* Flavour Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {flavours.map((flavour) => (
            <FlavourCard key={flavour.id} flavour={flavour} />
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-12 text-center sm:mt-16">
          <p className="font-['Anton'] text-2xl uppercase tracking-wide text-[#D5F36B] sm:text-3xl">
            NO BORING SIPS. ONLY GULLY VIBES.
          </p>
        </div>

      </div>
    </section>
  );
}

export default FlavoursSection;
