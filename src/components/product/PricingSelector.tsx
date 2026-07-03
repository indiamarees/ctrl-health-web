"use client";

import { useState } from "react";

export default function PricingSelector({
  onSelect,
}: {
  onSelect?: (price: number) => void;
}) {
  const [selected, setSelected] = useState<"trial" | "protocol">("protocol");

  const handleSelect = (option: "trial" | "protocol", price: number) => {
    setSelected(option);
    if (onSelect) onSelect(price);
  };

  return (
    <div className="flex flex-col space-y-4 w-full my-6">
      <div className="flex space-x-3 w-full">
        {/* Option A: 10-Day Trial */}
        <button
          onClick={() => handleSelect("trial", 599 + 80)}
          className={`flex-1 flex flex-col justify-between items-start text-left p-4 rounded-2xl transition-all duration-300 ${
            selected === "trial"
              ? "border border-emerald bg-white shadow-md scale-[1.02]"
              : "border border-transparent bg-white/60 hover:bg-white hover:shadow-sm"
          }`}
        >
          <div className="flex flex-col">
            <span className="font-bold text-emerald text-lg">10-Day Trial</span>
            <span className="text-sm text-indigo/70 font-medium mt-1">400g Pouch</span>
          </div>
          <div className="flex flex-col mt-4">
            <span className="font-bold text-emerald text-xl">₹599</span>
            <span className="text-xs text-indigo/60 font-medium">+ ₹80 shipping</span>
          </div>
          <div className="mt-4 w-full flex items-center justify-between text-sm font-bold text-emerald">
            <span>{selected === "trial" ? "✓ Selected" : "Select"}</span>
          </div>
        </button>

        {/* Option B: 30-Day Protocol */}
        <button
          onClick={() => handleSelect("protocol", 1499)}
          className={`flex-1 relative flex flex-col justify-between items-start text-left p-4 rounded-2xl transition-all duration-300 ${
            selected === "protocol"
              ? "border border-bronze bg-[#FFFDF8] shadow-lg scale-[1.02]"
              : "border border-transparent bg-white/60 hover:bg-white hover:shadow-sm"
          }`}
        >
          <div className="absolute -top-3 -right-2 bg-bronze text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm tracking-widest uppercase">
            Most Popular
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-emerald text-lg flex items-center gap-1">
              <span className="text-bronze">★</span> 30-Day Protocol
            </span>
            <span className="text-sm text-indigo/70 font-medium mt-1">3 × 400g (1.2kg)</span>
          </div>
          <div className="flex flex-col mt-4">
            <span className="font-bold text-emerald text-xl">₹1,499</span>
            <span className="text-xs text-emerald font-bold uppercase tracking-wide">FREE shipping</span>
            <span className="text-xs text-bronze font-bold mt-1">Save 15%</span>
          </div>
          <div className="mt-4 w-full flex items-center justify-between text-sm font-bold text-emerald">
            <span className={selected === "protocol" ? "text-bronze" : ""}>
              {selected === "protocol" ? "✓ Selected" : "Select"}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
