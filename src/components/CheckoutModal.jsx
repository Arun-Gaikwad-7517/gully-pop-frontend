
// import { useState } from "react";
// import { X, ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// function CheckoutModal({ product, quantity, onClose }) {
//   const [customerName, setCustomerName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [order, setOrder] = useState(null);

//   const price = 49;
//   const total = price * quantity;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!customerName.trim()) {
//       setError("Please enter your name.");
//       return;
//     }

//     if (!/^[6-9]\d{9}$/.test(phone)) {
//       setError("Enter a valid 10-digit mobile number.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_URL}/api/orders`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           customer_name: customerName.trim(),
//           phone,
//           flavour: product.name,
//           quantity: Number(quantity),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to place your order.");
//       }

//       setOrder(data.order);
//     } catch (err) {
//       setError(err.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const accent = product.accent || "#ffffff";

//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#171717] text-white shadow-2xl"
//         onClick={(e) => e.stopPropagation()}
//         style={{ border: `1px solid ${accent}55` }}
//       >
//         <button
//           onClick={onClose}
//           className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 transition hover:bg-white/20"
//           aria-label="Close checkout"
//         >
//           <X size={20} />
//         </button>

//         {order ? (
//           <div className="px-7 py-12 text-center">
//             <div
//               className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
//               style={{ backgroundColor: `${accent}22`, color: accent }}
//             >
//               <CheckCircle size={44} />
//             </div>

//             <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
//               Order Confirmed!
//             </p>

//             <h2 className="mb-3 text-4xl font-black uppercase">
//               YOU'RE IN!
//             </h2>

//             <p className="mb-6 text-sm text-white/60">
//               Your GULLY POP order has been placed successfully.
//             </p>

//             <div className="mb-7 rounded-2xl bg-white/5 p-5 text-left">
//               <div className="mb-3 flex justify-between">
//                 <span className="text-white/50">Order ID</span>
//                 <span className="font-bold">#{order.id}</span>
//               </div>

//               <div className="mb-3 flex justify-between">
//                 <span className="text-white/50">Flavour</span>
//                 <span className="font-bold">{order.flavour}</span>
//               </div>

//               <div className="mb-3 flex justify-between">
//                 <span className="text-white/50">Quantity</span>
//                 <span className="font-bold">{order.quantity}</span>
//               </div>

//               <div className="flex justify-between border-t border-white/10 pt-3">
//                 <span className="text-white/50">Total</span>
//                 <span className="text-xl font-black" style={{ color: accent }}>
//                   ₹{order.total_amount}
//                 </span>
//               </div>
//             </div>

//             <button
//               onClick={onClose}
//               className="flex w-full items-center justify-center gap-2 rounded-full py-4 font-black uppercase tracking-wider text-black transition hover:scale-[1.02]"
//               style={{ backgroundColor: accent }}
//             >
//               KEEP THE VIBE GOING <ArrowRight size={18} />
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="p-7 pb-5">
//               <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
//                 Almost there!
//               </p>

//               <h2 className="text-4xl font-black uppercase leading-none">
//                 LOCK YOUR
//                 <br />
//                 <span style={{ color: accent }}>POP.</span>
//               </h2>

//               <p className="mt-3 text-sm text-white/50">
//                 Just a few details and your order is in.
//               </p>
//             </div>

//             <div className="mx-7 mb-6 rounded-2xl bg-white/5 p-4">
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <p className="text-xs uppercase tracking-widest text-white/40">
//                     Your selection
//                   </p>
//                   <h3 className="mt-1 text-lg font-black uppercase">
//                     {product.name}
//                   </h3>
//                   <p className="mt-1 text-sm text-white/50">
//                     ₹{price} × {quantity} cans
//                   </p>
//                 </div>

//                 <div className="text-right">
//                   <p className="text-xs text-white/40">Total</p>
//                   <p className="text-2xl font-black" style={{ color: accent }}>
//                     ₹{total}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4 px-7 pb-7">
//               <div>
//                 <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">
//                   Your name
//                 </label>
//                 <input
//                   type="text"
//                   value={customerName}
//                   onChange={(e) => setCustomerName(e.target.value)}
//                   placeholder="Enter your name"
//                   maxLength={100}
//                   required
//                   className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white/50"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">
//                   Mobile number
//                 </label>
//                 <input
//                   type="tel"
//                   inputMode="numeric"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
//                   placeholder="10-digit mobile number"
//                   maxLength={10}
//                   required
//                   className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-white/50"
//                 />
//               </div>

//               {error && (
//                 <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
//                   {error}
//                 </p>
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex w-full items-center justify-center gap-2 rounded-full py-4 font-black uppercase tracking-wider text-black transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
//                 style={{ backgroundColor: accent }}
//               >
//                 <ShoppingBag size={18} />
//                 {loading ? "PLACING ORDER..." : "PLACE MY ORDER"}
//               </button>

//               <p className="text-center text-xs text-white/30">
//                 Your order will be saved securely.
//               </p>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default CheckoutModal;




import { useState } from "react";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  ArrowRight,
  Loader2,
} from "lucide-react";

function CheckoutModal({ items = [], product, quantity = 1, onClose, onOrderSuccess }) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  // Support both the new items prop and the older product prop.
  const safeItems = Array.isArray(items)
    ? items
    : [];

  const checkoutItems =
    safeItems.length > 0
      ? safeItems
      : product
        ? [{ ...product, quantity }]
        : [];

  // Calculate totals safely.
  const totalQuantity = checkoutItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const totalAmount = totalQuantity * 49;

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   if (!customerName.trim()) {
  //     setError("Please enter your name.");
  //     return;
  //   }

  //   if (!/^[6-9]\d{9}$/.test(phone)) {
  //     setError("Please enter a valid 10-digit Indian mobile number.");
  //     return;
  //   }

  //   if (checkoutItems.length === 0) {
  //     setError("Your cart is empty. Please add a flavour first.");
  //     return;
  //   }

  //   setIsLoading(true);

  //   try {
  //     const API_URL =
  //       import.meta.env.VITE_API_URL || "http://localhost:5000";

  //     const response = await fetch(`${API_URL}/api/orders`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         customer_name: customerName.trim(),
  //         phone,
  //         items: checkoutItems.map((item) => ({
  //           flavour: item.name,
  //           quantity: Number(item.quantity),
  //         })),
  //       }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.message || "Unable to place your order.");
  //     }

  //     setOrder(data);
  //     onOrderSuccess?.();
  //   } catch (err) {
  //     setError(err.message || "Something went wrong. Please try again.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };


const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!customerName.trim()) {
    setError("Please enter your name.");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    setError("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  if (checkoutItems.length === 0) {
    setError("Your cart is empty. Please add a flavour first.");
    return;
  }

  // Save the checkout details before clearing the cart.
  const checkoutTotal = totalAmount;
  const orderedItems = [...checkoutItems];

  setIsLoading(true);

  try {
    const API_URL =
      import.meta.env.VITE_API_URL || "http://localhost:5000";

    const response = await fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer_name: customerName.trim(),
        phone,
        items: orderedItems.map((item) => ({
          flavour: item.name,
          quantity: Number(item.quantity),
        })),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to place your order.");
    }

    // Handle both direct and nested API responses.
    const savedOrder = data.order || data;

    // Preserve the order details even after the cart is cleared.
    setOrder({
      ...savedOrder,
      items: savedOrder.items || orderedItems,
      total_amount:
        Number(savedOrder.total_amount) > 0
          ? Number(savedOrder.total_amount)
          : checkoutTotal,
    });

    // Clear the cart only after saving the order summary.
    onOrderSuccess?.();

  } catch (err) {
    setError(err.message || "Something went wrong. Please try again.");
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-5">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-black bg-[#fff8e9] p-5 shadow-[8px_8px_0px_#000] sm:p-7">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border-2 border-black bg-white p-2 transition hover:bg-[#ffcf33]"
          aria-label="Close checkout"
        >
          <X size={20} />
        </button>

        {!order ? (
          <>
            {/* Header */}
            <div className="mb-6 pr-10">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#ffcf33] px-3 py-1 text-xs font-black uppercase tracking-wider">
                <ShoppingBag size={14} />
                Gully Pop Checkout
              </div>

              <h2 className="text-4xl font-black uppercase leading-none tracking-tight">
                Place Your
                <br />
                <span className="text-[#ef5535]">Order!</span>
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Fill in your details and get your favourite Gully Pop.
              </p>
            </div>

            {/* Order items */}
            <div className="mb-6 rounded-2xl border-2 border-black bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-black uppercase">Your Order</h3>
                <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
                  {totalQuantity} CANS
                </span>
              </div>

              {checkoutItems.length > 0 ? (
                <div className="space-y-3">
                  {checkoutItems.map((item, index) => (
                    <div
                      key={item.id || item.name || index}
                      className="flex items-center justify-between gap-3 border-b border-dashed border-gray-300 pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-10 object-contain"
                          />
                        )}

                        <div className="min-w-0">
                          <p className="truncate font-black uppercase">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            ₹49 × {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 font-black">
                        ₹{Number(item.quantity || 0) * 49}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No items added yet.
                </p>
              )}

              <div className="mt-4 flex items-center justify-between border-t-2 border-black pt-3">
                <span className="font-black uppercase">Total Amount</span>
                <span className="text-2xl font-black text-[#ef5535]">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            {/* Customer form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border-2 border-black bg-white px-4 py-3 font-semibold outline-none transition focus:bg-[#fff1c7]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-wider">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border-2 border-black bg-white px-4 py-3 font-semibold outline-none transition focus:bg-[#fff1c7]"
                  required
                />
              </div>

              {error && (
                <div className="rounded-xl border-2 border-red-500 bg-red-50 p-3 text-sm font-semibold text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || checkoutItems.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-black bg-[#ffcf33] px-5 py-4 font-black uppercase tracking-wide shadow-[4px_4px_0px_#000] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Placing Order...
                  </>
                ) : (
                  <>
                    Confirm Order
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-gray-500">
              GULLY POP. FULL DESI. FULL POWER.
            </p>
          </>
        ) : (
          /* Success screen */
          <div className="py-5 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-black bg-[#b8f36b]">
              <CheckCircle2 size={42} />
            </div>

            <p className="mb-2 text-sm font-black uppercase tracking-widest text-[#ef5535]">
              Order Confirmed!
            </p>

            <h2 className="text-4xl font-black uppercase leading-none">
              You're
              <br />
              <span className="text-[#ef5535]">Awesome!</span>
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              Thanks {customerName}! Your Gully Pop order has been placed.
            </p>

            <div className="my-6 rounded-2xl border-2 border-black bg-white p-4 text-left">
              <div className="mb-3 flex justify-between">
                <span className="text-sm font-bold text-gray-500">
                  ORDER ID
                </span>
                <span className="font-black">
                  #{order.id || order.orderId || order.order_id || "CONFIRMED"}
                </span>
              </div>

              <div className="space-y-2">
                {(Array.isArray(order.items) ? order.items : checkoutItems).map(
                  (item, index) => (
                    <div
                      key={item.id || item.flavour || item.name || index}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="font-bold">
                        {item.flavour || item.name}
                      </span>
                      <span className="font-black">
                        × {item.quantity}
                      </span>
                    </div>
                  )
                )}
              </div>

              <div className="mt-4 flex justify-between border-t-2 border-black pt-3">
                <span className="font-black uppercase">Total Paid</span>
                <span className="text-xl font-black text-[#ef5535]">
                  ₹{Number(order.total_amount ?? totalAmount)}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full rounded-xl border-2 border-black bg-[#ffcf33] px-5 py-4 font-black uppercase shadow-[4px_4px_0px_#000] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckoutModal;
