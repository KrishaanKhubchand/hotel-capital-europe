"use client"

import Link from "next/link"

export function StickyPaywall() {
  return (
    <>
      {/* Gradient fade overlay on content */}
      <div 
        className="h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #faf9f7)"
        }}
      />
      
      {/* Sticky bottom banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-lg z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Lock icon + Message */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-stone-900 text-sm">
                  This article is for Premium subscribers
                </p>
                <p className="text-xs text-stone-500 hidden sm:block">
                  Get unlimited access to all FOJ content
                </p>
              </div>
            </div>
            
            {/* CTAs */}
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="px-5 py-2 bg-stone-900 text-white text-sm font-semibold rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap"
              >
                Subscribe Now
              </Link>
              <Link
                href="#"
                className="text-sm text-stone-600 hover:text-stone-900 transition-colors hidden sm:block"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
