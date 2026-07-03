"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutFlow() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSendOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleVerifyOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1000);
  };

  const handlePayment = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4);
    }, 2000);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      {/* Progress Dots */}
      {step < 4 && (
        <div className="flex justify-center space-x-2 mb-8">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-2 h-2 rounded-full ${step >= i ? 'bg-indigo' : 'bg-indigo/20'}`} />
          ))}
        </div>
      )}

      {/* Step 1: Mobile Number */}
      {step === 1 && (
        <div className="animate-fade-in">
          <h1 className="font-display text-2xl font-bold text-indigo mb-6">Enter your mobile number</h1>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 99999 99999"
            className="w-full h-14 border-b-2 border-indigo bg-transparent text-xl font-bold text-indigo mb-8 focus:outline-none placeholder:text-indigo/30"
          />
          <button
            onClick={handleSendOTP}
            disabled={phone.length < 10 || isLoading}
            className="w-full h-14 bg-amber text-white font-bold rounded-xl text-lg disabled:opacity-50 transition-all flex items-center justify-center shadow-md active:scale-95"
          >
            {isLoading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      )}

      {/* Step 2: OTP */}
      {step === 2 && (
        <div className="animate-fade-in">
          <h1 className="font-display text-2xl font-bold text-indigo mb-2">Verify OTP</h1>
          <p className="text-sm text-indigo/70 mb-6">Sent to {phone}</p>
          <input
            type="text"
            maxLength={4}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              if (e.target.value.length === 4) {
                setIsLoading(true);
                setTimeout(() => { setIsLoading(false); setStep(3); }, 1000);
              }
            }}
            placeholder="• • • •"
            className="w-full h-14 border-b-2 border-indigo bg-transparent text-center text-3xl tracking-[1em] font-bold text-indigo mb-8 focus:outline-none placeholder:text-indigo/20"
            autoComplete="one-time-code"
            autoFocus
          />
          <button
            onClick={handleVerifyOTP}
            disabled={otp.length !== 4 || isLoading}
            className="w-full h-14 bg-amber text-white font-bold rounded-xl text-lg disabled:opacity-50 transition-all flex items-center justify-center shadow-md active:scale-95"
          >
            {isLoading ? "Verifying..." : "Verify & Continue"}
          </button>
        </div>
      )}

      {/* Step 3: Address & Review */}
      {step === 3 && (
        <div className="animate-fade-in flex flex-col space-y-6">
          <h1 className="font-display text-2xl font-bold text-indigo">Delivery Details</h1>
          
          <div className="bg-white rounded-xl p-4 border border-indigo/10 shadow-sm relative focus-within:border-amber transition-colors">
            <span className="absolute right-4 top-4 text-indigo/30">📍</span>
            <input 
              type="text"
              placeholder="Search area or pincode..."
              className="w-full bg-transparent font-medium text-indigo focus:outline-none mb-4 pr-8 placeholder:text-indigo/30"
            />
            <input 
              type="text"
              placeholder="House / Flat / Block No."
              className="w-full border-t border-indigo/5 pt-4 bg-transparent text-sm text-indigo focus:outline-none placeholder:text-indigo/30"
            />
          </div>

          <div className="bg-white rounded-xl p-4 border border-indigo/10 shadow-sm">
            <h3 className="font-bold text-indigo mb-3">Order Summary</h3>
            <div className="flex justify-between text-sm text-indigo/80 mb-2">
              <span>Protocol + Extras</span>
              <span>₹1,598</span>
            </div>
            <div className="flex justify-between text-sm text-indigo/80 mb-4 border-b border-indigo/5 pb-4">
              <span>Shipping</span>
              <span className="text-teal font-bold uppercase">Free</span>
            </div>
            <div className="flex justify-between font-bold text-indigo text-lg">
              <span>Total</span>
              <span>₹1,598</span>
            </div>
            <p className="text-xs text-indigo/50 mt-1 text-right">Includes 5% GST</p>
          </div>

          <button
            onClick={handlePayment}
            className="w-full h-14 bg-indigo text-white font-bold rounded-xl text-lg hover:bg-indigo/90 transition-all flex items-center justify-center shadow-md relative overflow-hidden active:scale-95"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Securing payment...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="bg-white text-indigo px-2 py-0.5 rounded text-xs">UPI</span>
                Pay ₹1,598
              </span>
            )}
          </button>
        </div>
      )}

      {/* Step 4: Success */}
      {step === 4 && (
        <div className="animate-fade-in text-center flex flex-col items-center pt-8">
          <div className="w-20 h-20 bg-teal text-white rounded-full flex items-center justify-center text-4xl mb-6 shadow-lg shadow-teal/30">
            ✓
          </div>
          <h1 className="font-display text-3xl font-bold text-indigo mb-2">Order Confirmed</h1>
          <p className="text-indigo/70 font-medium mb-8">
            Your Protocol is being prepared. Order #CTRL{Math.floor(Math.random() * 100000)}
          </p>
          
          <button
            onClick={() => router.push('/')}
            className="w-full h-14 bg-amber text-white font-bold rounded-xl text-lg hover:bg-amber/90 transition-all shadow-md active:scale-95"
          >
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}
