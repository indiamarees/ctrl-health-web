import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-indigo text-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center text-center space-y-6">
        <h2 className="font-display text-2xl font-bold">CTRL+Health</h2>
        <div className="text-sm font-medium space-y-2 opacity-90">
          <p>FSSAI Registration No: 12423000000000</p>
          <p>GSTIN: 33XXXXX0000X1ZX</p>
        </div>
        <div className="flex space-x-6 text-sm font-medium">
          <Link href="/privacy" className="hover:text-amber transition-colors p-2">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-amber transition-colors p-2">Terms & Conditions</Link>
        </div>
        <p className="text-xs text-white/60 mt-8 font-medium">
          © {new Date().getFullYear()} CTRL+Health. Made fresh in Chennai.
        </p>
      </div>
    </footer>
  );
}
