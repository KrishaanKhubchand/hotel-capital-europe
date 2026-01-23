"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { X, Bug } from "lucide-react"

export type PaywallType = "none" | "modal" | "fade" | "sticky" | "pricing"

interface ArticleDebugPanelProps {
  currentPaywall: PaywallType
}

export function ArticleDebugPanel({ currentPaywall }: ArticleDebugPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  const paywallOptions: { value: PaywallType; label: string; description: string }[] = [
    { value: "none", label: "None", description: "Full article" },
    { value: "modal", label: "Modal", description: "Sifted Pro style" },
    { value: "fade", label: "Fade", description: "WSJ inline" },
    { value: "sticky", label: "Sticky", description: "WSJ bottom bar" },
    { value: "pricing", label: "Pricing", description: "With plans" },
  ]

  const handlePaywallChange = (paywall: PaywallType) => {
    const params = new URLSearchParams(searchParams.toString())
    if (paywall === "none") {
      params.delete("paywall")
    } else {
      params.set("paywall", paywall)
    }
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`
    router.push(newUrl)
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-10 h-10 bg-gray-900 hover:bg-gray-800 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
          title="Open Debug Panel"
        >
          <Bug className="w-5 h-5" />
        </button>
      )}

      {/* Panel */}
      {isOpen && (
        <div className="bg-gray-900 text-white text-sm rounded-xl shadow-2xl overflow-hidden w-64">
          {/* Header */}
          <div className="px-4 py-3 bg-gray-800 flex items-center justify-between">
            <span className="font-semibold">Article Paywall</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Options */}
          <div className="p-3 space-y-1">
            {paywallOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handlePaywallChange(option.value)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                  currentPaywall === option.value
                    ? "bg-white/10 text-white"
                    : "hover:bg-white/5 text-gray-300"
                }`}
              >
                <div>
                  <span className="font-medium">{option.label}</span>
                  <span className="text-gray-500 ml-2 text-xs">{option.description}</span>
                </div>
                {currentPaywall === option.value && (
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Current URL hint */}
          <div className="px-4 py-2 bg-gray-800/50 text-xs text-gray-500">
            ?paywall={currentPaywall === "none" ? "(none)" : currentPaywall}
          </div>
        </div>
      )}
    </div>
  )
}
