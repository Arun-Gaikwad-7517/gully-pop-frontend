
// import { useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ShoppingBag,
//   Plus,
//   Minus,
//   Check,
//   Sparkles,
//   Zap,
// } from "lucide-react";

// import { flavours } from "../data/flavours";
// import { useCart } from "../context/CartContext";

// function ProductDetails() {
//   const { productSlug } = useParams();

//   const { addToCart } = useCart();

//   const [quantity, setQuantity] = useState(1);
//   const [added, setAdded] = useState(false);

//   // Find selected product using URL
//   const product = flavours.find(
//     (item) =>
//       item.name.toLowerCase().replaceAll(" ", "-") === productSlug
//   );

//   // Handle invalid product URL
//   if (!product) {
//     return (
//       <div className="flex min-h-screen flex-col items-center justify-center bg-[#211936] px-5 text-center text-white">
//         <h1 className="font-['Anton'] text-5xl uppercase">
//           PRODUCT NOT FOUND
//         </h1>

//         <Link
//           to="/"
//           className="mt-6 rounded-full bg-[#F47732] px-7 py-3 font-bold text-[#211936]"
//         >
//           BACK TO HOME
//         </Link>
//       </div>
//     );
//   }

//   const handleAddToCart = () => {
//     addToCart(product.id, quantity);
//     setAdded(true);

//     setTimeout(() => {
//       setAdded(false);
//     }, 2000);
//   };

//   // Get all flavours except the currently selected product
//   const recommendedFlavours = flavours.filter(
//     (item) => item.id !== product.id
//   );

//   return (
//     <main
//       className="min-h-screen overflow-hidden"
//       style={{
//         backgroundColor: product.color,
//         color: "#211936",
//       }}
//     >
//       {/* Navigation */}
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
//         <Link
//           to="/"
//           className="text-2xl font-black tracking-tight text-white sm:text-3xl"
//         >
//           GULLY <span style={{ color: product.accent }}>POP!</span>
//         </Link>

//         <Link
//           to="/#shop"
//           className="flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-xs font-black tracking-widest text-white transition hover:bg-white hover:text-[#211936]"
//         >
//           <ArrowLeft size={15} />
//           BACK TO SHOP
//         </Link>
//       </nav>

//       {/* Main Product Section */}
//       <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-8 sm:px-8 md:grid-cols-2 md:gap-16 md:pb-28">

//         {/* Product Image */}
//         <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] bg-white/10 p-8 sm:min-h-[560px]">

//           {/* Background Circles */}
//           <div className="absolute h-64 w-64 rounded-full border border-white/30 sm:h-80 sm:w-80" />

//           <div className="absolute h-80 w-80 rounded-full border border-white/20 sm:h-[430px] sm:w-[430px]" />

//           <div
//             className="absolute h-52 w-52 rounded-full blur-3xl opacity-30"
//             style={{ backgroundColor: product.accent }}
//           />

//           <span className="absolute left-6 top-6 rounded-full bg-white/20 px-4 py-2 text-[10px] font-black tracking-widest text-white">
//             GULLY POP / ORIGINAL
//           </span>

//           <img
//             src={product.image}
//             alt={`${product.name} soda can`}
//             className="relative z-10 h-[340px] w-full object-contain drop-shadow-2xl transition duration-700 hover:scale-110 hover:-rotate-6 sm:h-[450px]"
//           />

//           <span className="absolute bottom-6 right-6 text-xs font-black tracking-widest text-white/70">
//             {product.fruit}
//           </span>
//         </div>

//         {/* Product Information */}
//         <div className="text-white">

//           <div className="mb-6 flex items-center gap-2 text-xs font-black tracking-[0.3em]">
//             <Sparkles size={17} />
//             THE GULLY COLLECTION
//           </div>

//           <p className="mb-3 text-sm font-black uppercase tracking-widest text-white/70">
//             {product.tagline}
//           </p>

//           <h1 className="font-['Anton'] text-6xl uppercase leading-[0.95] sm:text-7xl lg:text-8xl">
//             {product.name}
//             <span style={{ color: product.accent }}>.</span>
//           </h1>

//           <p className="mt-7 max-w-lg text-base leading-7 text-white/80">
//             {product.description}
//           </p>

//           {/* Price */}
//           <div className="mt-8 flex items-center gap-4">
//             <span className="text-4xl font-black">₹49</span>

//             <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold tracking-wider">
//               PRICE PER CAN
//             </span>
//           </div>

//           {/* Dynamic Gully Combo Offer */}
//           <div
//             className="group relative mt-8 overflow-hidden rounded-2xl border p-5 shadow-xl transition duration-500 sm:p-6"
//             style={{
//               background: `linear-gradient(135deg, #211936 0%, ${product.color} 180%)`,
//               borderColor: `${product.accent}80`,
//             }}
//           >
//             {/* Dynamic Accent Strip */}
//             <div
//               className="absolute left-0 top-0 h-full w-1.5"
//               style={{ backgroundColor: product.accent }}
//             />

//             {/* Dynamic Background Glow */}
//             <div
//               className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl opacity-30 transition duration-500 group-hover:opacity-60"
//               style={{ backgroundColor: product.accent }}
//             />

//             <div className="relative z-10">

//               {/* Offer Badge */}
//               <div className="mb-4 flex items-center justify-between">

//                 <span
//                   className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-black tracking-[0.18em]"
//                   style={{
//                     backgroundColor: product.accent,
//                     color: "#211936",
//                   }}
//                 >
//                   <Zap size={12} fill="currentColor" />
//                   SPECIAL DROP
//                 </span>

//                 <Sparkles
//                   size={23}
//                   style={{ color: product.accent }}
//                   className="transition duration-500 group-hover:rotate-12 group-hover:scale-110"
//                 />
//               </div>

//               {/* Offer Heading */}
//               <h3 className="font-['Anton'] text-3xl uppercase leading-none tracking-wide text-white sm:text-4xl">
//                 BUILD YOUR
//                 <br />
//                 <span style={{ color: product.accent }}>
//                   GULLY SQUAD!
//                 </span>
//               </h3>

//               {/* Offer Description */}
//               <p className="mt-4 max-w-md text-xs leading-6 text-white/75 sm:text-sm">
//                 Mix your favourite flavours. Pick your cans.
//                 Create your own GULLY POP squad.
//               </p>

//               {/* Bottom CTA */}
//               <div
//                 className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
//                 style={{
//                   borderColor: `${product.accent}40`,
//                 }}
//               >
//                 <span
//                   className="text-xs font-black tracking-widest"
//                   style={{ color: product.accent }}
//                 >
//                   MIX. MATCH. POP!
//                 </span>

//                 <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-white/60">
//                   COMBO DEALS COMING SOON

//                   <ArrowRight
//                     size={14}
//                     style={{ color: product.accent }}
//                     className="transition-transform group-hover:translate-x-1"
//                   />
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* Quantity Selector */}
//           <div className="mt-9">
//             <p className="mb-3 text-xs font-black tracking-widest">
//               SELECT QUANTITY
//             </p>

//             <div className="flex w-fit items-center gap-7 rounded-full border border-white/40 px-5 py-3">
//               <button
//                 onClick={() =>
//                   setQuantity((prev) => Math.max(1, prev - 1))
//                 }
//                 className="transition hover:scale-125"
//                 aria-label="Decrease quantity"
//               >
//                 <Minus size={18} />
//               </button>

//               <span className="min-w-5 text-center text-lg font-black">
//                 {quantity}
//               </span>

//               <button
//                 onClick={() =>
//                   setQuantity((prev) => prev + 1)
//                 }
//                 className="transition hover:scale-125"
//                 aria-label="Increase quantity"
//               >
//                 <Plus size={18} />
//               </button>
//             </div>
//           </div>

//           {/* Total and Add to Cart */}
//           <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">

//             <button
//               onClick={handleAddToCart}
//               className="flex flex-1 items-center justify-center gap-3 rounded-full bg-[#211936] px-7 py-5 text-sm font-black tracking-widest text-white shadow-xl transition hover:scale-105 hover:bg-white hover:text-[#211936]"
//             >
//               {added ? (
//                 <>
//                   <Check size={20} />
//                   ADDED TO CART
//                 </>
//               ) : (
//                 <>
//                   <ShoppingBag size={20} />
//                   ADD TO CART
//                 </>
//               )}
//             </button>

//             <div className="text-center sm:text-left">
//               <p className="text-[10px] font-bold tracking-widest text-white/70">
//                 TOTAL
//               </p>

//               <p className="text-2xl font-black">
//                 ₹{quantity * 49}
//               </p>
//             </div>
//           </div>

//           {/* Product Highlights */}
//           <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/30 pt-7">

//             <div>
//               <p className="text-xs font-black tracking-widest">
//                 THE FLAVOUR
//               </p>

//               <p className="mt-2 text-sm text-white/70">
//                 {product.fruit}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs font-black tracking-widest">
//                 THE VIBE
//               </p>

//               <p className="mt-2 text-sm text-white/70">
//                 BOLD. LOUD. GULLY.
//               </p>
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* THE REST OF THE SQUAD - Recommended Products */}
//       <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">

//         {/* Section Heading */}
//         <div className="mb-10 border-t border-white/20 pt-12">

//           <div className="mb-3 flex items-center gap-2 text-xs font-black tracking-[0.3em] text-white/70">
//             <Sparkles size={16} />
//             MEET THE WHOLE SQUAD
//           </div>

//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

//             <div>
//               <h2 className="font-['Anton'] text-5xl uppercase leading-none text-white sm:text-6xl">
//                 THE REST OF
//                 <span style={{ color: product.accent }}>
//                   {" "}THE SQUAD.
//                 </span>
//               </h2>

//               <p className="mt-4 text-sm text-white/70 sm:text-base">
//                 One flavour isn't enough. Explore the whole GULLY POP squad.
//               </p>
//             </div>

//             <span className="text-xs font-black tracking-widest text-white/60">
//               POP MORE. VIBE MORE.
//             </span>

//           </div>
//         </div>

//         {/* Recommended Product Cards */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

//           {recommendedFlavours.map((item) => {

//             const slug = item.name
//               .toLowerCase()
//               .replaceAll(" ", "-");

//             return (
//               <div
//                 key={item.id}
//                 className="group relative overflow-hidden rounded-[1.8rem] border border-white/15 p-5 transition duration-500 hover:-translate-y-2 hover:border-white/40"
//                 style={{
//                   backgroundColor: item.color,
//                 }}
//               >

//                 {/* Background Glow */}
//                 <div
//                   className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl transition duration-500 group-hover:opacity-50"
//                   style={{
//                     backgroundColor: item.accent,
//                   }}
//                 />

//                 {/* Flavour Label */}
//                 <div className="relative z-10 flex items-center justify-between">

//                   <span className="rounded-full bg-white/20 px-3 py-1.5 text-[9px] font-black tracking-widest text-white">
//                     GULLY POP / ORIGINAL
//                   </span>

//                   <Sparkles
//                     size={18}
//                     style={{ color: item.accent }}
//                   />

//                 </div>

//                 {/* Product Image */}
//                 <div className="relative flex h-64 items-center justify-center">

//                   <div className="absolute h-48 w-48 rounded-full border border-white/20" />

//                   <img
//                     src={item.image}
//                     alt={`${item.name} soda can`}
//                     className="relative z-10 h-56 w-full object-contain drop-shadow-2xl transition duration-700 group-hover:scale-110 group-hover:-rotate-6"
//                   />

//                 </div>

//                 {/* Product Information */}
//                 <div className="relative z-10">

//                   <p className="text-[10px] font-black tracking-widest text-white/60">
//                     {item.tagline}
//                   </p>

//                   <div className="mt-2 flex items-center justify-between gap-2">

//                     <h3 className="font-['Anton'] text-3xl uppercase text-white">
//                       {item.name}
//                       <span style={{ color: item.accent }}>.</span>
//                     </h3>

//                     <span className="text-xl font-black text-white">
//                       ₹49
//                     </span>

//                   </div>

//                   <p className="mt-2 text-xs leading-5 text-white/70">
//                     {item.description}
//                   </p>

//                   {/* Explore Button */}
//                   <Link
//                     to={`/shop/${slug}`}
//                     className="mt-6 flex items-center justify-between rounded-full bg-[#211936] px-5 py-4 text-xs font-black tracking-widest text-white transition duration-300 hover:bg-white hover:text-[#211936]"
//                   >
//                     EXPLORE FLAVOUR

//                     <ArrowRight
//                       size={17}
//                       className="transition-transform group-hover:translate-x-1"
//                     />
//                   </Link>

//                 </div>

//               </div>
//             );
//           })}

//         </div>
//       </section>

//       {/* Bottom Brand Strip */}
//       <div className="border-t border-white/20 px-5 py-7 text-center">
//         <p className="text-sm font-black tracking-[0.3em] text-white">
//           POP YOUR VIBE. ✦
//         </p>
//       </div>
//     </main>
//   );
// }

// export default ProductDetails;



import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  Sparkles,
  Zap,
} from "lucide-react";

import { flavours } from "../data/flavours";
import { useCart } from "../context/CartContext";
import CheckoutModal from "../components/CheckoutModal";

function ProductDetails() {
  const { productSlug } = useParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Find selected product using URL
  const product = flavours.find(
    (item) =>
      item.name.toLowerCase().replaceAll(" ", "-") === productSlug
  );

  // Handle invalid product URL
  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#211936] px-5 text-center text-white">
        <h1 className="font-['Anton'] text-5xl uppercase">
          PRODUCT NOT FOUND
        </h1>

        <Link
          to="/"
          className="mt-6 rounded-full bg-[#F47732] px-7 py-3 font-bold text-[#211936]"
        >
          BACK TO HOME
        </Link>
      </div>
    );
  }

  // Add product to cart
  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  // Open checkout
  const handleBuyNow = () => {
    setIsCheckoutOpen(true);
  };

  // Get all flavours except current product
  const recommendedFlavours = flavours.filter(
    (item) => item.id !== product.id
  );

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: product.color,
        color: "#211936",
      }}
    >
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link
          to="/"
          className="text-2xl font-black tracking-tight text-white sm:text-3xl"
        >
          GULLY <span style={{ color: product.accent }}>POP!</span>
        </Link>

        <Link
          to="/#shop"
          className="flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-xs font-black tracking-widest text-white transition hover:bg-white hover:text-[#211936]"
        >
          <ArrowLeft size={15} />
          BACK TO SHOP
        </Link>
      </nav>

      {/* Main Product Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-8 sm:px-8 md:grid-cols-2 md:gap-16 md:pb-28">

        {/* Product Image */}
        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] bg-white/10 p-8 sm:min-h-[560px]">

          <div className="absolute h-64 w-64 rounded-full border border-white/30 sm:h-80 sm:w-80" />

          <div className="absolute h-80 w-80 rounded-full border border-white/20 sm:h-[430px] sm:w-[430px]" />

          <div
            className="absolute h-52 w-52 rounded-full blur-3xl opacity-30"
            style={{ backgroundColor: product.accent }}
          />

          <span className="absolute left-6 top-6 rounded-full bg-white/20 px-4 py-2 text-[10px] font-black tracking-widest text-white">
            GULLY POP / ORIGINAL
          </span>

          <img
            src={product.image}
            alt={`${product.name} soda can`}
            className="relative z-10 h-[340px] w-full object-contain drop-shadow-2xl transition duration-700 hover:scale-110 hover:-rotate-6 sm:h-[450px]"
          />

          <span className="absolute bottom-6 right-6 text-xs font-black tracking-widest text-white/70">
            {product.fruit}
          </span>
        </div>

        {/* Product Information */}
        <div className="text-white">

          <div className="mb-6 flex items-center gap-2 text-xs font-black tracking-[0.3em]">
            <Sparkles size={17} />
            THE GULLY COLLECTION
          </div>

          <p className="mb-3 text-sm font-black uppercase tracking-widest text-white/70">
            {product.tagline}
          </p>

          <h1 className="font-['Anton'] text-6xl uppercase leading-[0.95] sm:text-7xl lg:text-8xl">
            {product.name}
            <span style={{ color: product.accent }}>.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-white/80">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-4xl font-black">₹49</span>

            <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold tracking-wider">
              PRICE PER CAN
            </span>
          </div>

          {/* Dynamic Gully Combo Offer */}
          <div
            className="group relative mt-8 overflow-hidden rounded-2xl border p-5 shadow-xl transition duration-500 sm:p-6"
            style={{
              background: `linear-gradient(135deg, #211936 0%, ${product.color} 180%)`,
              borderColor: `${product.accent}80`,
            }}
          >
            <div
              className="absolute left-0 top-0 h-full w-1.5"
              style={{ backgroundColor: product.accent }}
            />

            <div
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl opacity-30 transition duration-500 group-hover:opacity-60"
              style={{ backgroundColor: product.accent }}
            />

            <div className="relative z-10">

              <div className="mb-4 flex items-center justify-between">
                <span
                  className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-black tracking-[0.18em]"
                  style={{
                    backgroundColor: product.accent,
                    color: "#211936",
                  }}
                >
                  <Zap size={12} fill="currentColor" />
                  SPECIAL DROP
                </span>

                <Sparkles
                  size={23}
                  style={{ color: product.accent }}
                  className="transition duration-500 group-hover:rotate-12 group-hover:scale-110"
                />
              </div>

              <h3 className="font-['Anton'] text-3xl uppercase leading-none tracking-wide text-white sm:text-4xl">
                BUILD YOUR
                <br />
                <span style={{ color: product.accent }}>
                  GULLY SQUAD!
                </span>
              </h3>

              <p className="mt-4 max-w-md text-xs leading-6 text-white/75 sm:text-sm">
                Mix your favourite flavours. Pick your cans.
                Create your own GULLY POP squad.
              </p>

              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: `${product.accent}40` }}
              >
                <span
                  className="text-xs font-black tracking-widest"
                  style={{ color: product.accent }}
                >
                  MIX. MATCH. POP!
                </span>

                <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-white/60">
                  COMBO DEALS COMING SOON

                  <ArrowRight
                    size={14}
                    style={{ color: product.accent }}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mt-9">
            <p className="mb-3 text-xs font-black tracking-widest">
              SELECT QUANTITY
            </p>

            <div className="flex w-fit items-center gap-7 rounded-full border border-white/40 px-5 py-3">
              <button
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
                className="transition hover:scale-125"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>

              <span className="min-w-5 text-center text-lg font-black">
                {quantity}
              </span>

              <button
                onClick={() =>
                  setQuantity((prev) => Math.min(100, prev + 1))
                }
                className="transition hover:scale-125"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Add to Cart and Buy Now */}
          <div className="mt-8 flex flex-col gap-4">

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-3 rounded-full bg-[#211936] px-6 py-5 text-xs font-black tracking-widest text-white shadow-xl transition hover:scale-105 hover:bg-white hover:text-[#211936]"
              >
                {added ? (
                  <>
                    <Check size={20} />
                    ADDED TO CART
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    ADD TO CART
                  </>
                )}
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                className="flex flex-1 items-center justify-center gap-3 rounded-full px-6 py-5 text-xs font-black tracking-widest shadow-xl transition hover:scale-105"
                style={{
                  backgroundColor: product.accent,
                  color: "#211936",
                }}
              >
                BUY NOW
                <ArrowRight size={19} />
              </button>

            </div>

            {/* Total */}
            <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-5 py-4">
              <p className="text-xs font-bold tracking-widest text-white/70">
                YOUR TOTAL
              </p>

              <p className="text-2xl font-black">
                ₹{quantity * 49}
              </p>
            </div>

          </div>

          {/* Product Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/30 pt-7">

            <div>
              <p className="text-xs font-black tracking-widest">
                THE FLAVOUR
              </p>

              <p className="mt-2 text-sm text-white/70">
                {product.fruit}
              </p>
            </div>

            <div>
              <p className="text-xs font-black tracking-widest">
                THE VIBE
              </p>

              <p className="mt-2 text-sm text-white/70">
                BOLD. LOUD. GULLY.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Recommended Products */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">

        <div className="mb-10 border-t border-white/20 pt-12">

          <div className="mb-3 flex items-center gap-2 text-xs font-black tracking-[0.3em] text-white/70">
            <Sparkles size={16} />
            MEET THE WHOLE SQUAD
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <h2 className="font-['Anton'] text-5xl uppercase leading-none text-white sm:text-6xl">
                THE REST OF
                <span style={{ color: product.accent }}>
                  {" "}THE SQUAD.
                </span>
              </h2>

              <p className="mt-4 text-sm text-white/70 sm:text-base">
                One flavour isn't enough. Explore the whole GULLY POP squad.
              </p>
            </div>

            <span className="text-xs font-black tracking-widest text-white/60">
              POP MORE. VIBE MORE.
            </span>

          </div>
        </div>

        {/* Recommended Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {recommendedFlavours.map((item) => {

            const slug = item.name
              .toLowerCase()
              .replaceAll(" ", "-");

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-[1.8rem] border border-white/15 p-5 transition duration-500 hover:-translate-y-2 hover:border-white/40"
                style={{ backgroundColor: item.color }}
              >

                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl transition duration-500 group-hover:opacity-50"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="relative z-10 flex items-center justify-between">

                  <span className="rounded-full bg-white/20 px-3 py-1.5 text-[9px] font-black tracking-widest text-white">
                    GULLY POP / ORIGINAL
                  </span>

                  <Sparkles
                    size={18}
                    style={{ color: item.accent }}
                  />

                </div>

                <div className="relative flex h-64 items-center justify-center">

                  <div className="absolute h-48 w-48 rounded-full border border-white/20" />

                  <img
                    src={item.image}
                    alt={`${item.name} soda can`}
                    className="relative z-10 h-56 w-full object-contain drop-shadow-2xl transition duration-700 group-hover:scale-110 group-hover:-rotate-6"
                  />

                </div>

                <div className="relative z-10">

                  <p className="text-[10px] font-black tracking-widest text-white/60">
                    {item.tagline}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">

                    <h3 className="font-['Anton'] text-3xl uppercase text-white">
                      {item.name}
                      <span style={{ color: item.accent }}>.</span>
                    </h3>

                    <span className="text-xl font-black text-white">
                      ₹49
                    </span>

                  </div>

                  <p className="mt-2 text-xs leading-5 text-white/70">
                    {item.description}
                  </p>

                  <Link
                    to={`/shop/${slug}`}
                    className="mt-6 flex items-center justify-between rounded-full bg-[#211936] px-5 py-4 text-xs font-black tracking-widest text-white transition duration-300 hover:bg-white hover:text-[#211936]"
                  >
                    EXPLORE FLAVOUR

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Bottom Brand Strip */}
      <div className="border-t border-white/20 px-5 py-7 text-center">
        <p className="text-sm font-black tracking-[0.3em] text-white">
          POP YOUR VIBE. ✦
        </p>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          items={[{ ...product, quantity }]}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}

    </main>
  );
}

export default ProductDetails;
