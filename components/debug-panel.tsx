"use client"

import { useState } from "react"
import Link from "next/link"
import { X, Bug, Sparkles } from "lucide-react"

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false)

  const mainPages = [
    { href: "/", label: "TBJ Home", description: "Tanzania Business Journal" },
    { href: "/about", label: "About", description: "About TBJ" },
    { href: "/resources", label: "Resources", description: "TBJ Resources" },
    { href: "/reports", label: "Reports", description: "Premium Reports" },
    { href: "/timeline", label: "Timeline", description: "TBJ Timeline" },
  ]

  return (
    <div className="fixed bottom-4 right-4 z-50">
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
        <div className="bg-gray-900 text-white text-sm rounded-lg shadow-xl overflow-hidden w-64 max-h-[80vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 bg-gray-800 sticky top-0">
            <span className="font-medium flex items-center gap-2">
              <Bug className="w-4 h-4" />
              Debug Panel
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Variations Link - Featured */}
          <div className="p-2">
            <Link
              href="/variations"
              className="flex items-center gap-2 px-2 py-2.5 bg-violet-600 hover:bg-violet-500 rounded transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">Publication Variations</span>
            </Link>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mx-2" />

          {/* Links */}
          <div className="p-2 space-y-1">
            <p className="px-2 py-1 text-xs text-gray-400 uppercase tracking-wide">
              Tanzania Business Journal
            </p>
            {mainPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="block px-2 py-2 hover:bg-gray-800 rounded transition-colors"
              >
                <span className="font-medium">{page.label}</span>
                <span className="text-gray-400 ml-2 text-xs">{page.description}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
