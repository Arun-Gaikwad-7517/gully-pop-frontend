
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-black bg-[#171717] text-[#fff8e9]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#ef5535]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-[#ffcf33]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1600px] px-5 pb-6 pt-16 sm:px-8 md:px-12 md:pt-24">

        {/* Brand statement */}
        <div className="mb-16 border-b border-white/20 pb-12 md:mb-20 md:pb-16">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.35em] text-[#ffcf33]">
            Made for the streets. Loved everywhere.
          </p>

          <h2 className="font-['Anton'] text-[17vw] uppercase leading-[0.8] tracking-tight sm:text-8xl md:text-[11rem]">
            STAY WILD.
            <br />
            <span className="text-[#ffcf33]">KEEP POPPIN'.</span>
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base">
              From the gully to the world. Big flavours, crazy vibes and
              absolutely no boring sips. This is GULLY POP.
            </p>

            <Link
              to="/shop"
              className="rounded-full bg-[#ffcf33] px-6 py-4 text-sm font-black uppercase text-black transition hover:-translate-y-1 hover:bg-[#ef5535]"
            >
              Grab Your Pop ↗
            </Link>
          </div>
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Logo */}
          <div>
            <Link
              to="/"
              className="inline-block font-['Anton'] text-5xl uppercase leading-none tracking-tight text-[#ffcf33]"
            >
              GULLY
              <br />
              POP<span className="text-[#ef5535]">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/50">
              Not just a soda. It's a whole street-side feeling.
              Pop open the madness!
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-[#ffcf33]">
              Explore
            </h3>

            <div className="flex flex-col items-start gap-3">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/shop" className="footer-link">Shop All</Link>
              <Link to="/#flavours" className="footer-link">Our Flavours</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-[#ffcf33]">
              Get In Touch
            </h3>

            <div className="flex flex-col items-start gap-3">
              <a href="mailto:hello@gullypop.in" className="footer-link">
                hello@gullypop.in
              </a>
              <a href="/#shop" className="footer-link">
                Find Your Flavour
              </a>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-[#ffcf33]">
              Follow The Madness
            </h3>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/30 px-5 py-3 text-xs font-black uppercase transition hover:border-[#ffcf33] hover:bg-[#ffcf33] hover:text-black"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/30 px-5 py-3 text-xs font-black uppercase transition hover:border-[#ef5535] hover:bg-[#ef5535] hover:text-black"
              >
                YouTube ↗
              </a>
            </div>

            <p className="mt-4 text-xs text-white/40">
              Follow us. Stay connected.
            </p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-semibold text-white/40">
            © {new Date().getFullYear()} GULLY POP. ALL RIGHTS RESERVED.
          </p>

          <p className="text-xs font-black uppercase tracking-wider text-[#ffcf33]">
            Born in the gully ↗ Made to pop.
          </p>
        </div>
      </div>

      <style>{`
        .footer-link {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.6);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .footer-link:hover {
          color: #ffcf33;
          transform: translateX(5px);
        }
      `}</style>
    </footer>
  );
}

export default Footer;
