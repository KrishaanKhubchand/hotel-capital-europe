import Link from "next/link"
import { atlas } from "#site/content"

const typeColors: Record<string, string> = {
  company: "bg-blue-100 text-blue-800",
  institution: "bg-amber-100 text-amber-800",
  sector: "bg-emerald-100 text-emerald-800",
  term: "bg-violet-100 text-violet-800",
}

const typeLabels: Record<string, string> = {
  company: "Company",
  institution: "Institution",
  sector: "Sector",
  term: "Term",
}

export const metadata = {
  title: "Tanzania Business Atlas | Tanzania Business Journal",
  description: "Comprehensive reference guide to Tanzania's key companies, institutions, sectors, and business terms. Your definitive resource for East African business intelligence.",
}

export default function AtlasPage() {
  const sortedEntries = [...atlas].sort((a, b) => a.title.localeCompare(b.title))

  const stats = {
    companies: atlas.filter(e => e.type === 'company').length,
    institutions: atlas.filter(e => e.type === 'institution').length,
    sectors: atlas.filter(e => e.type === 'sector').length,
    terms: atlas.filter(e => e.type === 'term').length,
  }

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Top Bar */}
      <div className="border-b border-stone-300">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <span className="text-stone-600">{today}</span>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-stone-600 hover:text-stone-900 transition-colors">
              Sign In
            </Link>
            <Link
              href="#"
              className="bg-stone-900 text-white px-4 py-1.5 rounded hover:bg-stone-800 transition-colors font-medium"
            >
              Subscribe
            </Link>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <header className="border-b-4 border-stone-900">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <Link href="/">
            <h1 className="font-serif text-3xl md:text-4xl tracking-wide text-stone-900" style={{ fontFamily: "Crimson Text, serif" }}>
              TANZANIA BUSINESS JOURNAL
            </h1>
            <p className="text-sm text-stone-500 mt-1 tracking-widest uppercase">
              Intelligence for East African business
            </p>
          </Link>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-stone-200 sticky top-0 bg-[#faf9f7] z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-8 py-3">
            <Link href="/" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              About
            </Link>
            <Link href="/atlas" className="text-sm font-medium text-stone-900 transition-colors">
              Atlas
            </Link>
            <Link href="/resources" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Resources
            </Link>
            <Link href="/reports" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Special Reports
            </Link>
            <Link href="/timeline" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Timeline
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Listing */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1
                className="font-serif text-4xl font-bold text-stone-900 mb-4"
                style={{ fontFamily: "Crimson Text, serif" }}
              >
                Tanzania Business Atlas
              </h1>
              <p className="text-lg text-stone-600 max-w-2xl">
                Your comprehensive reference guide to Tanzania&apos;s key companies, government institutions,
                economic sectors, and essential business terms.
              </p>
            </div>

            {/* Entry Grid */}
            {sortedEntries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sortedEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={entry.permalink}
                    className="group bg-white border border-stone-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${typeColors[entry.type]}`}>
                        {typeLabels[entry.type]}
                      </span>
                      {entry.category && (
                        <span className="text-xs text-stone-500 uppercase">
                          {entry.category}
                        </span>
                      )}
                    </div>
                    <h3
                      className="font-serif text-lg font-semibold text-stone-900 group-hover:text-stone-600 transition-colors mb-2"
                      style={{ fontFamily: "Crimson Text, serif" }}
                    >
                      {entry.title}
                    </h3>
                    <p className="text-sm text-stone-600 line-clamp-2">
                      {entry.summary}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-lg p-12 text-center">
                <p className="text-stone-500">
                  Atlas entries coming soon. Check back for comprehensive profiles of Tanzania&apos;s key business players.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              {/* Stats */}
              <div className="bg-white border border-stone-200 rounded-lg p-6 mb-6">
                <h3
                  className="font-serif text-lg font-semibold text-stone-900 mb-4"
                  style={{ fontFamily: "Crimson Text, serif" }}
                >
                  Atlas Overview
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-stone-600">Companies</span>
                    <span className="font-semibold text-stone-900">{stats.companies}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-stone-600">Institutions</span>
                    <span className="font-semibold text-stone-900">{stats.institutions}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-stone-600">Sectors</span>
                    <span className="font-semibold text-stone-900">{stats.sectors}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-stone-600">Terms</span>
                    <span className="font-semibold text-stone-900">{stats.terms}</span>
                  </li>
                  <li className="flex justify-between border-t border-stone-200 pt-3 mt-3">
                    <span className="text-stone-600 font-medium">Total</span>
                    <span className="font-bold text-stone-900">{atlas.length}</span>
                  </li>
                </ul>
              </div>

              {/* Browse by Type */}
              <div className="bg-white border border-stone-200 rounded-lg p-6">
                <h3
                  className="font-serif text-lg font-semibold text-stone-900 mb-4"
                  style={{ fontFamily: "Crimson Text, serif" }}
                >
                  Browse by Type
                </h3>
                <div className="space-y-2">
                  {Object.entries(typeLabels).map(([type, label]) => (
                    <div
                      key={type}
                      className={`text-sm px-3 py-2 rounded ${typeColors[type]} flex justify-between items-center`}
                    >
                      <span>{label}s</span>
                      <span className="font-semibold">
                        {atlas.filter(e => e.type === type).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer spacer */}
      <div className="h-16" />
    </div>
  )
}
