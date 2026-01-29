import Link from "next/link"
import { getAllPublications } from "@/lib/config/publications"

export const metadata = {
  title: "Publication Variations | Preview System",
  description: "Preview different publication verticals using the TBJ design system",
}

export default function VariationsPage() {
  const publications = getAllPublications()

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Header */}
      <header className="border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-2xl font-bold text-stone-900" style={{ fontFamily: "Crimson Text, serif" }}>
                Publication Variations
              </h1>
              <p className="text-stone-600 text-sm mt-1">
                Preview different publication verticals using the TBJ design system
              </p>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
            >
              Back to TBJ
            </Link>
          </div>
        </div>
      </header>

      {/* Grid of Publications */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publications.map((pub) => (
            <div
              key={pub.id}
              className="bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Card Header */}
              <div className="bg-stone-900 px-5 py-4">
                <h2
                  className="font-serif text-lg font-bold text-[#d4c5a9] tracking-wide"
                  style={{ fontFamily: "Crimson Text, serif" }}
                >
                  {pub.name}
                </h2>
                <p className="text-stone-400 text-xs mt-1">{pub.tagline}</p>
              </div>

              {/* Card Body */}
              <div className="p-5">
                {/* Categories Preview */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wide mb-2">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pub.categories.slice(1, 6).map((cat) => (
                      <span
                        key={cat.id}
                        className={`text-xs font-medium ${cat.color} bg-stone-100 px-2 py-0.5 rounded`}
                      >
                        {cat.label}
                      </span>
                    ))}
                    {pub.categories.length > 6 && (
                      <span className="text-xs text-stone-400">
                        +{pub.categories.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Market Pulse Preview */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wide mb-2">
                    Market Pulse
                  </p>
                  <div className="space-y-1">
                    {pub.marketPulse.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span className="text-stone-600">{item.label}</span>
                        <span className="font-medium text-stone-900">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview Button */}
                <Link
                  href={`/variations/${pub.id}`}
                  className="block w-full text-center bg-stone-900 text-white py-2.5 rounded-lg hover:bg-stone-800 transition-colors font-medium text-sm"
                >
                  Preview Homepage
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-stone-100 rounded-lg p-6">
          <h3 className="font-serif text-lg font-bold text-stone-900 mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
            About This Tool
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            This variations preview system helps visualize potential new publications using the existing TBJ design.
            Each variation shows real layout and components with custom branding, copy, and categories.
            The article content remains from TBJ as placeholders to demonstrate the layout.
          </p>
        </div>
      </main>
    </div>
  )
}
