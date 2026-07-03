import PricingSelectorClient from "../[slug]/PricingSelectorClient";
import IngredientGrid from "@/components/product/IngredientGrid";
import WhatsAppWidget from "@/components/layout/WhatsAppWidget";

export const metadata = {
  title: "The Morning Upgrade — Couples Wellness Pack | CTRL+Health",
};

export default function CouplesComboPage() {
  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 mb-24 relative">
      <div className="w-full aspect-[4/3] bg-indigo/5 rounded-3xl mb-8 flex items-center justify-center border-2 border-white relative overflow-hidden shadow-sm">
        <div className="flex w-full h-full">
          <div className="flex-1 flex flex-col items-center justify-center border-r border-indigo/10 relative bg-gold/10">
            <span className="absolute top-4 left-4 bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-indigo backdrop-blur-sm shadow-sm">For Him</span>
            <span className="text-6xl">🥣</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center relative bg-rose/10">
            <span className="absolute top-4 right-4 bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-indigo backdrop-blur-sm shadow-sm">For Her</span>
            <span className="text-6xl">🥣</span>
          </div>
        </div>
      </div>

      <h1 className="font-display text-[32px] md:text-[48px] font-bold text-indigo leading-tight mb-3">
        The Morning Upgrade — Couples Wellness Pack
      </h1>
      
      <p className="text-base text-indigo/90 font-medium leading-relaxed mb-8">
        "Because you both deserve a functional breakfast. Formulated for his hair and her skin — in one order."
      </p>

      <div className="border-2 border-amber bg-[#FFF8ED] rounded-xl p-6 mb-8 flex flex-col items-start shadow-sm relative">
        <div className="absolute -top-3 -right-2 bg-amber text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm tracking-wider uppercase">
          Best Value
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-indigo text-xl">Couples Combo (2.4kg)</span>
          <span className="text-sm text-indigo/70 font-medium mt-1">1x Follicle & Focus + 1x Glow & Restore</span>
        </div>
        <div className="flex flex-col mt-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-indigo text-2xl">₹2,799</span>
            <span className="text-sm text-indigo/40 line-through">₹2,998</span>
          </div>
          <span className="text-xs text-teal font-bold uppercase tracking-wide mt-1">FREE shipping</span>
          <span className="text-xs text-amber font-bold mt-1">Save ₹200</span>
        </div>
      </div>

      <PricingSelectorClient isCombo={true} />
      
      <IngredientGrid />

      <WhatsAppWidget />
    </div>
  );
}
