"use client";

import { useState } from "react";
import { HiEnvelope, HiSparkles } from "react-icons/hi2";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <section className="py-16 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-700 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium backdrop-blur-md">
          <HiSparkles /> Stay Updated With Daily Job Alerts
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Never Miss a Career Opportunity
        </h2>
        <p className="text-slate-100 text-sm max-w-xl mx-auto font-light leading-relaxed">
          Subscribe to our job newsletter and get personalized job recommendations sent straight to your inbox every week.
        </p>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-white/10 border border-white/20 rounded-xl backdrop-blur-md text-white placeholder-slate-200 focus-within:bg-white/20 transition-all">
            <HiEnvelope className="text-slate-200 text-lg shrink-0" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full bg-transparent outline-none text-sm font-medium placeholder-slate-200"
              required
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-white text-blue-700 font-bold text-sm rounded-xl hover:bg-slate-100 transition-colors shadow-lg cursor-pointer shrink-0"
          >
            Subscribe Now
          </button>
        </form>
      </div>
    </section>
  );
}
