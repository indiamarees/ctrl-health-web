import Link from "next/link";

export default function FounderProof() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
      <h2 className="font-display text-[24px] italic text-indigo mb-8">
        "Why I Built This. (A 90-Second Explanation.)"
      </h2>
      
      <div className="w-full max-w-[390px] rounded-2xl overflow-hidden shadow-lg relative bg-indigo/5 aspect-[9/16] flex items-center justify-center group border border-indigo/10">
        <Link 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="absolute inset-0 flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-105"
        >
          {/* Play Button */}
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-md mb-4 backdrop-blur-sm">
            <svg className="w-8 h-8 text-indigo ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="text-sm font-medium text-indigo bg-white/90 px-4 py-2 rounded-full backdrop-blur-sm">
            Watch Founder's Story
          </span>
        </Link>
      </div>

      <div className="mt-8 max-w-[390px] text-left">
        <p className="text-base text-indigo font-sans leading-relaxed">
          "I am Marees, a healthcare operations specialist with a Lean Six Sigma Black Belt. I built CTRL+Health because I watched professionals optimize every KPI except the one that matters most: what they eat at 7am."
        </p>
      </div>
    </section>
  );
}
