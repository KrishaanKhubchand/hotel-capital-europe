"use client"

import Link from "next/link"

export function FadePaywall() {
  return (
    <div className="relative">
      {/* Gradient fade overlay */}
      <div 
        className="absolute -top-32 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #faf9f7)"
        }}
      />
      
      {/* Paywall banner */}
      <div className="bg-[#faf9f7] pt-8 pb-16">
        <div className="max-w-lg mx-auto text-center">
          {/* Logo/Brand */}
          <h3 
            className="font-serif text-2xl tracking-wide text-stone-900 mb-4"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            FAMILY OFFICE JOURNAL
          </h3>
          
          {/* Message */}
          <p 
            className="font-serif text-xl text-stone-700 mb-8"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            Continue reading with a<br />FOJ subscription
          </p>
          
          {/* CTA */}
          <Link
            href="#"
            className="inline-block px-8 py-3 bg-stone-900 text-white font-semibold rounded-lg hover:bg-stone-800 transition-colors mb-6"
          >
            Subscribe Now
          </Link>
          
          {/* Sign in link */}
          <p className="text-sm text-stone-500">
            Already a subscriber?{" "}
            <Link href="#" className="text-stone-700 hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
