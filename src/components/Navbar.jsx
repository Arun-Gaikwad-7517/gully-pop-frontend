import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Flavours", href: "#flavours" },
  { name: "Our Story", href: "#story" },
  { name: "Shop", href: "#shop" },
  { name: "Get Your Pop", href: "#order" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#211936]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 lg:px-12">

        {/* Brand Logo */}
        <a
          href="#home"
          className="text-2xl font-black tracking-tight text-[#FFF2D9] sm:text-3xl"
        >
          GULLY <span className="text-[#F47732]">POP!</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#FFF2D9] transition-colors duration-300 hover:text-[#D5F36B]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#order"
          className="hidden rounded-full bg-[#F47732] px-6 py-3 text-sm font-bold text-[#211936] transition-transform hover:scale-105 md:inline-block"
        >
          ORDER NOW
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#FFF2D9] md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#211936] px-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-semibold text-[#FFF2D9] transition-colors hover:text-[#D5F36B]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#order"
            onClick={() => setIsOpen(false)}
            className="rounded-full bg-[#F47732] px-5 py-3 text-center font-bold text-[#211936]"
          >
            ORDER NOW
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
