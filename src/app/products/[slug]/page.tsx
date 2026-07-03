import { notFound } from "next/navigation";
import PricingSelectorClient from "./PricingSelectorClient";
import IngredientGrid from "@/components/product/IngredientGrid";
import WhatsAppWidget from "@/components/layout/WhatsAppWidget";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" & ");
  return {
    title: `The 30-Day ${name} Protocol | CTRL+Health`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const products: Record<string, { title: string, color: string, text: string }> = {
    "follicle-focus": { title: "Follicle & Focus", color: "bg-gold", text: "Targets hair thinning and poor focus." },
    "glow-restore": { title: "Glow & Restore", color: "bg-rose", text: "Targets hormonal acne, sebum overproduction, and Omega-7 deficiency." },
    "metabolic-reset": { title: "Metabolic Reset", color: "bg-teal", text: "Targets insulin resistance, cravings, and sluggish metabolism." },
  };

  const product = products[slug as keyof typeof products];
  
  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 mb-24 relative">
      <div className={`w-full aspect-square ${product.color}/10 rounded-3xl mb-8 flex items-center justify-center border-2 border-white relative shadow-sm`}>
        <div className="text-8xl">🥣</div>
        <div className="absolute bottom-4 flex space-x-2">
          <div className="w-2 h-2 rounded-full bg-indigo/80"></div>
          <div className="w-2 h-2 rounded-full bg-indigo/20"></div>
          <div className="w-2 h-2 rounded-full bg-indigo/20"></div>
        </div>
      </div>

      <h1 className="font-display text-[32px] md:text-[48px] font-bold text-indigo leading-tight mb-3">
        The 30-Day {product.title} Protocol
      </h1>
      
      <div className="flex items-center space-x-2 mb-4">
        <span className="text-amber text-lg">★★★★★</span>
        <span className="text-indigo/70 font-medium text-sm">(47 reviews)</span>
      </div>

      <p className="text-base text-indigo/90 font-medium leading-relaxed mb-8">
        "{product.text}"
      </p>

      <PricingSelectorClient />

      <IngredientGrid />

      <WhatsAppWidget />
    </div>
  );
}
