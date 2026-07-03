const TRUST_ITEMS = [
  { icon: '✦', label: 'Zero Refined Sugar' },
  { icon: '🌾', label: 'Formulated for Low GI' },
  { icon: '🇮🇳', label: '100% Indigenous Superfoods' },
  { icon: '📍', label: 'Made Fresh in Chennai' },
];

export default function TrustBand() {
  return (
    <div className="w-full bg-emerald h-[56px] flex items-center shadow-inner">
      <div className="w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex w-full items-center space-x-8 overflow-x-auto hide-scrollbar touch-pan-x snap-x snap-mandatory">
          {TRUST_ITEMS.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center space-x-2 whitespace-nowrap snap-start shrink-0"
            >
              <span className="text-bronze" aria-hidden="true">{item.icon}</span>
              <span className="text-[12px] md:text-[13px] font-medium text-parchment tracking-wide">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
