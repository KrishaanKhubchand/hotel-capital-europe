"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"

export function PricingPaywall() {
  const [trialEnabled, setTrialEnabled] = useState(true)

  const features = [
    "Exclusive deal flow & co-investment opportunities",
    "In-depth analysis from family office insiders",
    "Weekly curated briefings delivered to your inbox",
  ]

  // Calculate a date 7 days from now for the trial end
  const trialEndDate = new Date()
  trialEndDate.setDate(trialEndDate.getDate() + 7)
  const formattedTrialEnd = trialEndDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="relative">
      {/* Gradient fade overlay */}
      <div 
        className="absolute -top-40 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, #faf9f7 80%)"
        }}
      />
      
      {/* Pricing section */}
      <div className="bg-[#faf9f7] pt-8 pb-16 px-4 relative">
        {/* Blurred hidden text behind - creates "there's more content" effect */}
        <div className="absolute inset-x-0 top-0 px-4 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div className="max-w-3xl mx-auto space-y-4 blur-[6px] opacity-30 pt-4">
            <p className="text-stone-800 leading-relaxed">
              "We've been watching family offices grow in sophistication for the past decade," said Jonathan Gray, Blackstone's president and COO. "They want institutional-quality access, but they don't want to be treated like just another LP."
            </p>
            <p className="text-stone-800 leading-relaxed">
              The platform will offer three tiers of service, with the highest tier providing direct access to Blackstone's deal teams and the ability to co-invest alongside the firm's flagship funds at reduced management fees.
            </p>
            <p className="text-stone-800 leading-relaxed">
              Industry observers note that Blackstone's move follows similar initiatives from competitors including Apollo, KKR, and Carlyle, all of whom have been quietly building family office practices over the past two years.
            </p>
            <p className="text-stone-800 leading-relaxed">
              For families in this segment, the appeal is clear: access to deals that were previously reserved for sovereign wealth funds and the largest pension plans, combined with the white-glove service typically associated with private banks.
            </p>
          </div>
        </div>

        <div className="max-w-md mx-auto relative z-10">
          {/* Container Box */}
          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-2xl shadow-stone-400/20">
            {/* Premium Content label */}
            <p className="text-stone-400 uppercase tracking-widest text-xs mb-3 text-center">
              Premium Content
            </p>
            
            {/* Headline */}
            <h2 
              className="font-serif text-2xl md:text-3xl font-bold text-stone-900 text-center mb-3 leading-tight"
              style={{ fontFamily: "Crimson Text, serif" }}
            >
              Continue reading with a membership
            </h2>
            
            <p className="text-stone-600 text-center mb-8">
              Get unlimited access to exclusive deals, analysis, and insights.
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-stone-600 text-sm leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>

            {/* Toggle */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-stone-700 font-medium text-sm">
                  I want to try Premium for free
                </span>
                <button
                  onClick={() => setTrialEnabled(!trialEnabled)}
                  className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
                    trialEnabled ? "bg-stone-800" : "bg-stone-300"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${
                      trialEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="space-y-3 mb-6">
              {/* Trial Card */}
              <button
                onClick={() => setTrialEnabled(true)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  trialEnabled
                    ? "bg-stone-50 border-stone-800"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="font-semibold text-stone-900">
                  7-Day Free Trial
                </div>
                <div className="text-stone-500 text-sm">
                  Then $9.99/month · No payment now
                </div>
              </button>

              {/* Annual Card */}
              <button
                onClick={() => setTrialEnabled(false)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all relative ${
                  !trialEnabled
                    ? "bg-stone-50 border-stone-800"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-stone-900">
                      Annual Access
                    </div>
                    <div className="text-stone-500 text-sm">
                      $79/year · Save 34%
                    </div>
                  </div>
                  <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full uppercase tracking-wide">
                    Best Value
                  </span>
                </div>
              </button>
            </div>

            {/* CTA Button */}
            <Link
              href="#"
              className="flex items-center justify-center gap-2 w-full py-4 bg-stone-900 text-white font-semibold rounded-xl hover:bg-stone-800 transition-colors"
            >
              {trialEnabled ? "Start Free Trial" : "Subscribe Now"}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Reassurance */}
            <p className="text-center text-stone-400 text-xs mt-4">
              Cancel anytime before {formattedTrialEnd}. No risks, no charges.
            </p>

            {/* Sign in link */}
            <p className="text-center text-sm text-stone-500 mt-4">
              Already a subscriber?{" "}
              <Link href="#" className="text-stone-700 font-medium hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
