import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative w-full px-4 pt-12 pb-16 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col space-y-6">
        <h1 className="font-display text-[36px] md:text-[56px] font-bold leading-tight text-emerald tracking-[-0.02em]">
          Your Breakfast is Stealing<br />
          Your Hair & Skin.<br />
          Let's Fix It.
        </h1>
        <p className="text-base md:text-lg text-indigo opacity-90 max-w-2xl font-medium">
          Clinical-grade functional muesli.<br />
          Zero sugar. 5-minute prep.
        </p>

        <div className="pt-6 mt-4 md:max-w-xl border-b border-emerald/10 pb-8 mb-2">
          <Link
            href="/checkout"
            className="flex w-full items-center justify-center min-h-[64px] rounded-full bg-bronze text-white text-xl font-bold transition-all duration-300 ease-out hover:bg-bronze/90 hover:shadow-lg hover:-translate-y-1 shadow-md active:scale-95"
          >
            BUY NOW
          </Link>
          <p className="text-center text-sm text-indigo/60 mt-3 font-medium">Get the 30-Day Protocol • Free Shipping</p>
        </div>

        <div className="flex flex-col space-y-4 pt-4 md:max-w-xl">
          <p className="text-sm font-bold text-emerald uppercase tracking-widest mb-1">Or explore specific protocols:</p>
          <Link 
            href="/products/follicle-focus"
            className="group flex w-full items-center min-h-[72px] rounded-2xl bg-white/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 ease-out hover:bg-white hover:shadow-lg hover:-translate-y-1 shadow-sm border border-emerald/5"
          >
            <span className="text-2xl mr-4" aria-hidden="true">🧬</span>
            <span className="flex flex-col text-left">
              <span className="font-bold text-emerald leading-tight text-lg">I want thicker hair</span>
              <span className="font-bold text-emerald leading-tight text-lg">& focus.</span>
            </span>
          </Link>

          <Link 
            href="/products/glow-restore"
            className="group flex w-full items-center min-h-[72px] rounded-2xl bg-white/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 ease-out hover:bg-white hover:shadow-lg hover:-translate-y-1 shadow-sm border border-emerald/5"
          >
            <span className="text-2xl mr-4" aria-hidden="true">🌿</span>
            <span className="flex flex-col text-left">
              <span className="font-bold text-emerald leading-tight text-lg">I want clear skin &</span>
              <span className="font-bold text-emerald leading-tight text-lg">hormone balance.</span>
            </span>
          </Link>

          <Link 
            href="/products/metabolic-reset"
            className="group flex w-full items-center min-h-[72px] rounded-2xl bg-white/70 backdrop-blur-sm px-5 py-4 transition-all duration-300 ease-out hover:bg-white hover:shadow-lg hover:-translate-y-1 shadow-sm border border-emerald/5"
          >
            <span className="text-2xl mr-4" aria-hidden="true">⚡</span>
            <span className="flex flex-col text-left">
              <span className="font-bold text-emerald leading-tight text-lg">I want to control my</span>
              <span className="font-bold text-emerald leading-tight text-lg">weight & blood sugar.</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
