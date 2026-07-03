"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PricingSelector from "@/components/product/PricingSelector";
import StickyCart from "@/components/product/StickyCart";

export default function PricingSelectorClient({ isCombo = false }: { isCombo?: boolean }) {
  const [price, setPrice] = useState(isCombo ? 2799 : 1499);
  const router = useRouter();

  const handleBuyNow = () => {
    // Proceed directly to checkout without upsell
    router.push("/checkout");
  };

  return (
    <>
      {!isCombo && <PricingSelector onSelect={setPrice} />}
      
      {/* Sticky Buy Now Button on mobile within the flow */}
      <div className="sticky bottom-4 z-30 mt-8 w-full sm:hidden">
        <button
          onClick={handleBuyNow}
          className="w-full h-14 bg-bronze text-white font-bold rounded-full text-lg shadow-lg active:scale-95 transition-transform"
        >
          BUY NOW — ₹{price.toLocaleString()} {(price === 1499 || price === 2799 ? '(incl. 5% GST)' : '')}
        </button>
      </div>

      {/* Desktop Buy Now */}
      <div className="hidden sm:block mt-8">
        <button
          onClick={handleBuyNow}
          className="w-full max-w-sm h-14 bg-bronze text-white font-bold rounded-full text-lg shadow-lg active:scale-95 transition-transform hover:bg-bronze/90"
        >
          BUY NOW — ₹{price.toLocaleString()}
        </button>
      </div>

      <StickyCart price={price} onBuyNow={handleBuyNow} />
    </>
  );
}
