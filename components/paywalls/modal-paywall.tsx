"use client"

import Link from "next/link"

interface ModalPaywallProps {
  onClose?: () => void
}

export function ModalPaywall({ onClose }: ModalPaywallProps) {
  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center relative">
          {/* Optional close button */}
          {onClose && (
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          
          {/* Lock icon */}
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          
          {/* Headline */}
          <h2 
            className="font-serif text-2xl font-bold text-stone-900 mb-3"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            Only Premium subscribers<br />can read this article
          </h2>
          
          {/* Description */}
          <p className="text-stone-600 mb-8 leading-relaxed">
            Subscribe to access in-depth analysis, exclusive deals coverage, and strategic insights from leading family offices.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Link
              href="#"
              className="px-6 py-3 bg-stone-900 text-white font-semibold rounded-lg hover:bg-stone-800 transition-colors"
            >
              Start free trial
            </Link>
            <Link
              href="#"
              className="px-6 py-3 border border-stone-300 text-stone-700 font-semibold rounded-lg hover:bg-stone-50 transition-colors"
            >
              Log in
            </Link>
          </div>
          
          {/* Secondary links */}
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link href="#" className="text-stone-500 hover:text-stone-700 transition-colors">
              Find out more
            </Link>
            <span className="text-stone-300">·</span>
            <Link href="/" className="text-stone-500 hover:text-stone-700 transition-colors">
              Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
