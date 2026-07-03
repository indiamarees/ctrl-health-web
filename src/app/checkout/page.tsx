import CheckoutFlow from "@/components/checkout/CheckoutFlow";

export const metadata = {
  title: "Checkout | CTRL+Health",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-kavuni flex flex-col">
      <div className="w-full bg-white border-b border-indigo/10 py-4 px-4 flex justify-center sticky top-0 z-50 shadow-sm">
        <span className="font-display text-xl font-bold text-indigo tracking-tight">CTRL+Health</span>
      </div>
      <CheckoutFlow />
    </div>
  );
}
