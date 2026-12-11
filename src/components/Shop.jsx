import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";

import { flavours } from "../data/flavours";
import { useCart } from "../context/CartContext";
import CheckoutModal from "../components/CheckoutModal";

function Shop() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    cartCount,
    cartTotal,
    clearCart,
  } = useCart();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Prepare all selected cart products for checkout
  const cartItems = flavours
    .filter((flavour) => cart[flavour.id] > 0)
    .map((flavour) => ({
      ...flavour,
      quantity: cart[flavour.id],
    }));

  return (
    <section
      id="shop"
      className="relative overflow-hidden bg-[#F5F0E8] px-5 py-20 text-[#211936] sm:px-8 md:py-28"
    >
      <div className="pointer-events-none absolute -right-24 top-20 h-64 w-64 rounded-full bg-[#F47732]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.3em] text-[#F47732]">
              THE GULLY STORE / 001
            </p>

            <h2 className="font-['Anton'] text-5xl uppercase leading-none sm:text-6xl md:text-8xl">
              GRAB YOUR
              <br />
              <span className="text-[#F47732]">GULLY POP.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-6 text-[#211936]/70 sm:text-base">
              Pick your flavour. Bring the vibe. Let the good times pop.
            </p>
          </div>

          {/* Cart Summary */}
          <div className="flex w-fit flex-wrap items-center gap-4 rounded-full border-2 border-[#211936] px-5 py-3">
            <div className="relative">
              <ShoppingBag size={22} />

              {cartCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#F47732] text-xs font-black text-white">
                  {cartCount}
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Your Cart
              </p>

              <p className="text-sm font-black">
                ₹{cartTotal}
              </p>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setIsCheckoutOpen(true)}
              disabled={cartCount === 0}
              className="rounded-full bg-[#F47732] px-4 py-2 text-xs font-black tracking-wider text-white transition hover:bg-[#211936] disabled:cursor-not-allowed disabled:opacity-40"
            >
              CHECKOUT
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {flavours.map((flavour, index) => {
            const quantity = cart[flavour.id] || 0;

            const productSlug = flavour.name
              .toLowerCase()
              .replaceAll(" ", "-");

            return (
              <article
                key={flavour.id}
                className="group overflow-hidden rounded-2xl border border-[#211936]/10 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Clickable Product Image */}
                <Link
                  to={`/shop/${productSlug}`}
                  className="relative flex h-72 items-center justify-center overflow-hidden p-6 sm:h-80"
                  style={{ backgroundColor: flavour.color }}
                >
                  <span className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-[10px] font-black tracking-widest text-white">
                    0{index + 1} / GULLY POP
                  </span>

                  <span className="absolute bottom-4 right-4 text-xs font-black tracking-widest text-white/70">
                    {flavour.fruit}
                  </span>

                  <img
                    src={flavour.image}
                    alt={`${flavour.name} soda can`}
                    className="relative z-10 h-full max-h-64 w-full object-contain drop-shadow-2xl transition duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  />

                  <div className="absolute h-40 w-40 rounded-full border border-white/20" />
                  <div className="absolute h-52 w-52 rounded-full border border-white/10" />
                </Link>

                {/* Product Details */}
                <div className="p-5">
                  <Link to={`/shop/${productSlug}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-black uppercase leading-none transition-colors hover:text-[#F47732]">
                          {flavour.name}
                        </h3>

                        <p className="mt-2 text-[10px] font-bold tracking-widest text-[#F47732]">
                          {flavour.tagline}
                        </p>
                      </div>

                      <p className="text-xl font-black">
                        ₹49
                      </p>
                    </div>

                    <p className="mt-4 min-h-10 text-xs leading-5 text-[#211936]/60">
                      {flavour.description}
                    </p>

                    <p className="mt-3 text-xs font-black uppercase tracking-wider text-[#F47732]">
                      VIEW PRODUCT{" "}
                      <ArrowUpRight size={14} className="inline" />
                    </p>
                  </Link>

                  {/* Add to Cart Controls */}
                  {quantity === 0 ? (
                    <button
                      onClick={() => addToCart(flavour.id)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#211936] px-5 py-3 text-xs font-black tracking-widest text-white transition hover:bg-[#F47732]"
                    >
                      ADD TO CART
                      <ArrowUpRight size={16} />
                    </button>
                  ) : (
                    <div className="mt-5 flex items-center justify-between rounded-full bg-[#211936] px-4 py-2.5 text-white">
                      <button
                        onClick={() => decreaseQuantity(flavour.id)}
                        className="rounded-full p-1 transition hover:bg-white/20"
                        aria-label={`Remove one ${flavour.name}`}
                      >
                        <Minus size={17} />
                      </button>

                      <span className="text-sm font-black">
                        {quantity} IN CART
                      </span>

                      <button
                        onClick={() => addToCart(flavour.id)}
                        className="rounded-full p-1 transition hover:bg-white/20"
                        aria-label={`Add one ${flavour.name}`}
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#211936]/20 pt-7 sm:flex-row">
          <p className="text-xs font-black uppercase tracking-[0.2em]">
            FOUR FLAVOURS. ONE GULLY.
          </p>

          <p className="text-sm font-black uppercase text-[#F47732]">
            POP YOUR VIBE. ✦
          </p>
        </div>

      </div>

      {/* Multi-Product Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          items={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderSuccess={clearCart}
        />
      )}
    </section>
  );
}

export default Shop;
