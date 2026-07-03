"use client";

import { useState, useEffect } from "react";

export default function StickyCart({
  price,
  onBuyNow
}: {
  price: number;
  onBuyNow: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky cart after scrolling 500px down
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-indigo w-full border-t border-indigo/20 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transform transition-transform animate-slide-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-kavuni rounded border border-white/10 flex items-center justify-center text-xl">
            🥣
          </div>
          <span className="text-white font-medium text-sm hidden sm:block">
            The Protocol — <span className="font-bold">₹{price.toLocaleString()}</span>
          </span>
          <span className="text-white font-bold text-sm sm:hidden">
            ₹{price.toLocaleString()}
          </span>
        </div>
        
        <button
          onClick={onBuyNow}
          className="bg-amber text-white font-bold h-11 px-6 rounded-xl w-[140px] hover:bg-amber/90 active:scale-95 transition-all"
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
}
