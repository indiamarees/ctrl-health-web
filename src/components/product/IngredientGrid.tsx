"use client";

import { useState } from "react";

interface Ingredient {
  name: string;
  emoji: string;
  claim: string;
  science: string;
  citation: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    name: "Sea Buckthorn",
    emoji: "🌱",
    claim: "Omega-7 for cellular skin repair",
    science: "Palmitoleic acid supports sebocyte regulation",
    citation: "Journal of Investigative Dermatology",
  },
  {
    name: "Watermelon Seeds",
    emoji: "🍉",
    claim: "DHT blocker at the follicle",
    science: "Lycopene + zinc suppress 5-alpha reductase",
    citation: "Clinical Nutrition",
  },
  {
    name: "Kavuni Rice",
    emoji: "🌾",
    claim: "Low GI, antioxidant-dense",
    science: "Anthocyanins reduce oxidative sebum triggers",
    citation: "Food Chemistry Advances",
  },
  {
    name: "Flaxseed",
    emoji: "🪴",
    claim: "Hormone clearance support",
    science: "Lignans bind excess estrogen for excretion",
    citation: "Endocrine Research",
  },
];

export default function IngredientGrid() {
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  return (
    <div className="w-full my-8">
      <h2 className="font-display text-[20px] italic text-indigo mb-6">
        "What's Inside — And Why It Works"
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {INGREDIENTS.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIngredient(item)}
            className="flex items-center p-3 rounded-xl border border-indigo/10 bg-white hover:border-amber/50 hover:shadow-sm transition-all text-left group"
          >
            <div className="w-12 h-12 flex-shrink-0 bg-kavuni group-hover:bg-amber/10 rounded-lg flex items-center justify-center text-2xl mr-3 transition-colors">
              {item.emoji}
            </div>
            <span className="font-bold text-sm text-indigo">{item.name}</span>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedIngredient && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-indigo/40 backdrop-blur-sm transition-opacity p-4 sm:p-0">
          <div 
            className="w-full sm:max-w-md bg-kavuni bg-cellular rounded-3xl p-6 shadow-2xl transform transition-transform animate-slide-up sm:animate-fade-in border border-indigo/10 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-indigo/5">
                {selectedIngredient.emoji}
              </div>
              <button 
                onClick={() => setSelectedIngredient(null)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-indigo/60 hover:text-indigo hover:bg-indigo/5 transition-colors shadow-sm"
              >
                ✕
              </button>
            </div>
            
            <h3 className="font-display text-2xl font-bold text-indigo mb-2">
              {selectedIngredient.name}
            </h3>
            <p className="text-base text-indigo/90 font-medium mb-6">
              {selectedIngredient.claim}
            </p>
            
            <div className="bg-white/80 rounded-xl p-4 mb-6 border border-indigo/5">
              <p className="text-xs uppercase tracking-wider text-indigo/60 font-bold mb-2">The Science</p>
              <p className="text-sm text-indigo font-medium leading-relaxed">
                {selectedIngredient.science}
              </p>
            </div>

            <p className="text-xs text-indigo/50 font-medium">
              Source: {selectedIngredient.citation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
