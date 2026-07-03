"use client";

import { useState } from "react";

const MOCK_ORDERS = [
  { id: "CTRL10294", date: "2026-05-12", status: "Delivered", product: "The 30-Day Glow & Restore Protocol", amount: "₹1,499" },
  { id: "CTRL10452", date: "2026-06-20", status: "In Transit", product: "The Morning Upgrade — Couples Wellness Pack", amount: "₹2,799" },
];

export default function ProfileFlow() {
  const [step, setStep] = useState<"phone" | "otp" | "dashboard">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
    }, 1000);
  };

  const handleVerifyOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("dashboard");
    }, 1000);
  };

  if (step === "dashboard") {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-emerald mb-8">My Account</h1>
        
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-emerald/5 mb-8">
          <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-indigo/10">
            <div className="w-16 h-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center text-xl font-bold">
              {phone.slice(-2)}
            </div>
            <div>
              <p className="text-sm text-indigo/60 font-medium">Logged in as</p>
              <p className="text-lg font-bold text-indigo">{phone}</p>
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold text-indigo mb-6">Order History</h2>
          
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => (
              <div key={order.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 md:p-6 border border-indigo/10 rounded-2xl hover:border-bronze/40 transition-colors">
                <div className="flex flex-col space-y-1 mb-4 md:mb-0">
                  <span className="text-xs font-bold tracking-widest text-indigo/50 uppercase">Order {order.id}</span>
                  <span className="font-bold text-indigo text-lg">{order.product}</span>
                  <span className="text-sm text-indigo/70 font-medium">{order.date} • {order.amount}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase ${
                    order.status === "Delivered" ? "bg-emerald/10 text-emerald" : "bg-bronze/10 text-bronze"
                  }`}>
                    {order.status}
                  </span>
                  <button className="text-sm font-bold text-indigo hover:text-emerald transition-colors px-4 py-2 bg-parchment rounded-full">
                    Track
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto px-4 py-16 flex flex-col items-center">
      <div className="w-20 h-20 bg-emerald/5 rounded-full flex items-center justify-center mb-8 border border-emerald/10">
        <span className="text-3xl text-emerald">✨</span>
      </div>
      
      {step === "phone" && (
        <div className="w-full animate-fade-in text-center">
          <h1 className="font-display text-3xl font-bold text-emerald mb-2">Welcome Back</h1>
          <p className="text-indigo/70 font-medium mb-8">Enter your mobile number to sign in or create an account.</p>
          
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 99999 99999"
            className="w-full h-14 border-b-2 border-indigo bg-transparent text-center text-xl font-bold text-indigo mb-8 focus:outline-none placeholder:text-indigo/30"
          />
          <button
            onClick={handleSendOTP}
            disabled={phone.length < 10 || isLoading}
            className="w-full h-14 bg-emerald text-white font-bold rounded-full text-lg disabled:opacity-50 transition-all flex items-center justify-center shadow-lg active:scale-95"
          >
            {isLoading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      )}

      {step === "otp" && (
        <div className="w-full animate-fade-in text-center">
          <h1 className="font-display text-3xl font-bold text-emerald mb-2">Verify OTP</h1>
          <p className="text-indigo/70 font-medium mb-8">Code sent to {phone}</p>
          
          <input
            type="text"
            maxLength={4}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              if (e.target.value.length === 4) {
                setIsLoading(true);
                setTimeout(() => { setIsLoading(false); setStep("dashboard"); }, 1000);
              }
            }}
            placeholder="• • • •"
            className="w-full h-14 border-b-2 border-indigo bg-transparent text-center text-4xl tracking-[0.5em] font-bold text-indigo mb-8 focus:outline-none placeholder:text-indigo/20"
            autoComplete="one-time-code"
            autoFocus
          />
          <button
            onClick={handleVerifyOTP}
            disabled={otp.length !== 4 || isLoading}
            className="w-full h-14 bg-emerald text-white font-bold rounded-full text-lg disabled:opacity-50 transition-all flex items-center justify-center shadow-lg active:scale-95"
          >
            {isLoading ? "Verifying..." : "Sign In"}
          </button>
        </div>
      )}
    </div>
  );
}
