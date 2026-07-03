const INGREDIENTS = [
  "Thick Rolled Oats",
  "Barley Flakes",
  "Sliced Mamra Almonds",
  "Watermelon Seeds",
  "Pumpkin Seeds",
  "Extra Virgin Coconut Oil",
  "Granular Monk Fruit Sweetener",
  "Pure Vanilla Extract",
  "Pink Himalayan Salt",
  "Kavuni Rice Flakes (Black Rice Aval)",
  "Dried Pomegranate Seeds (Anardana)",
  "Dried Sea Buckthorn Berries (Whole)",
  "Unsweetened Cacao Nibs"
];

// Map emojis for rotating animation
const ANIMATED_INGREDIENTS = ["🌾", "🌿", "🥥", "🍉", "🎃", "🍫", "🍓", "🍚"];

export default function IngredientBowl() {
  return (
    <section className="w-full px-4 py-20 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-emerald/10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24">
        
        {/* Animated Bowl Visual */}
        <div className="w-full md:w-1/2 flex items-center justify-center relative">
          {/* Inner Bowl / Background */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-bronze/30 bg-[#F6F1E9] flex items-center justify-center shadow-inner">
            <span className="text-8xl md:text-9xl z-10 filter drop-shadow-xl">🥣</span>
            
            {/* Rotating Elements */}
            <div className="absolute inset-0 w-full h-full animate-spin-slow rounded-full opacity-80">
              {ANIMATED_INGREDIENTS.map((item, i) => {
                const angle = (i * 360) / ANIMATED_INGREDIENTS.length;
                const radius = 45; // percentage
                return (
                  <div
                    key={i}
                    className="absolute text-2xl md:text-3xl"
                    style={{
                      top: `${50 - Math.cos((angle * Math.PI) / 180) * radius}%`,
                      left: `${50 + Math.sin((angle * Math.PI) / 180) * radius}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div className="animate-spin-slow" style={{ animationDirection: 'reverse' }}>
                      {item}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Glowing ring */}
            <div className="absolute inset-0 w-full h-full rounded-full border-[1px] border-emerald/20 scale-[1.15]" />
            <div className="absolute inset-0 w-full h-full rounded-full border-[1px] border-bronze/10 scale-[1.3]" />
          </div>
        </div>

        {/* Ingredient List */}
        <div className="w-full md:w-1/2 flex flex-col">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald mb-6">
            The Golden Ratio
          </h2>
          <p className="text-indigo/80 font-medium mb-8 leading-relaxed max-w-lg">
            Every protocol is meticulously crafted. Here is our master blend, ordered precisely from highest quantity to our most potent micro-actives.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
            {INGREDIENTS.map((ingredient, idx) => (
              <li key={idx} className="flex items-start group">
                <span className="text-bronze mr-3 mt-1 text-[10px] group-hover:scale-125 transition-transform">✦</span>
                <span className="text-sm font-bold text-indigo leading-snug pt-1 tracking-wide">
                  {ingredient}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
