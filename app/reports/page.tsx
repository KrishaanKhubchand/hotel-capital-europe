"use client"

import { useState } from "react"
import Link from "next/link"
import { Lock, FileText, Download, BookOpen, TrendingUp, Building2, Landmark, BarChart3 } from "lucide-react"
import { DebugPanel } from "@/components/debug-panel"

const reportCategories = [
  { id: "all", label: "All Reports" },
  { id: "sector", label: "Sector Deep Dives" },
  { id: "quarterly", label: "Quarterly Outlooks" },
  { id: "investment", label: "Investment Guides" },
  { id: "regulatory", label: "Regulatory Guides" },
  { id: "deal-tracker", label: "Deal Trackers" },
]

const categoryIcons: Record<string, React.ReactNode> = {
  sector: <Building2 className="w-4 h-4" />,
  quarterly: <TrendingUp className="w-4 h-4" />,
  investment: <BarChart3 className="w-4 h-4" />,
  regulatory: <Landmark className="w-4 h-4" />,
  "deal-tracker": <FileText className="w-4 h-4" />,
}

const categoryColors: Record<string, string> = {
  sector: "text-emerald-700 bg-emerald-50",
  quarterly: "text-blue-700 bg-blue-50",
  investment: "text-violet-700 bg-violet-50",
  regulatory: "text-amber-700 bg-amber-50",
  "deal-tracker": "text-rose-700 bg-rose-50",
}

interface Report {
  slug: string
  title: string
  description: string
  category: string
  pages: number
  date: string
  isPremium: boolean
  isNew?: boolean
  isFeatured?: boolean
  coverImage?: string
  authors: string[]
  tableOfContents?: string[]
}

const reports: Report[] = [
  {
    slug: "tanzania-mining-sector-2026",
    title: "Tanzania Mining Sector Report 2026",
    description: "The definitive analysis of Tanzania's mining landscape — from Geita's gold expansion to emerging rare earth opportunities. Includes 5-year production forecasts, regulatory analysis, and investment thesis.",
    category: "sector",
    pages: 52,
    date: "January 2026",
    isPremium: true,
    isNew: true,
    isFeatured: true,
    authors: ["Joseph Mwenda", "Dr. Amina Kassim"],
    tableOfContents: [
      "Executive Summary",
      "Gold Production & Outlook",
      "Tanzanite & Gemstones",
      "Rare Earth Opportunities",
      "Regulatory Landscape",
      "Investment Thesis",
    ],
  },
  {
    slug: "tanzania-economic-outlook-q1-2026",
    title: "Tanzania Economic Outlook Q1 2026",
    description: "Comprehensive quarterly analysis of Tanzania's macroeconomic performance, fiscal policy, and sector-by-sector growth drivers. Essential reading for strategic planning.",
    category: "quarterly",
    pages: 38,
    date: "January 2026",
    isPremium: true,
    authors: ["Grace Kimaro", "Dr. Honest Ngowi"],
    tableOfContents: [
      "GDP Growth & Drivers",
      "Inflation & Monetary Policy",
      "Fiscal Position",
      "Trade & Current Account",
      "Sector Outlook",
      "Risk Assessment",
    ],
  },
  {
    slug: "investing-in-tanzanian-agriculture",
    title: "Investing in Tanzanian Agriculture",
    description: "A practical guide for investors exploring Tanzania's agricultural sector — from cashew processing to horticultural exports. Covers market entry, regulatory requirements, and case studies.",
    category: "investment",
    pages: 44,
    date: "December 2025",
    isPremium: true,
    authors: ["John Mwakyusa"],
    tableOfContents: [
      "Market Overview",
      "Key Crops & Value Chains",
      "Investment Structures",
      "Regulatory Requirements",
      "Case Studies",
      "Risk Factors",
    ],
  },
  {
    slug: "tanzania-deal-flow-h2-2025",
    title: "Tanzania Deal Flow H2 2025",
    description: "Complete analysis of M&A, private equity, and venture activity in Tanzania during the second half of 2025. Includes deal database, valuation benchmarks, and investor insights.",
    category: "deal-tracker",
    pages: 28,
    date: "January 2026",
    isPremium: true,
    authors: ["Fatuma Salum"],
  },
  {
    slug: "2026-mining-regulation-handbook",
    title: "2026 Mining Regulation Handbook",
    description: "Comprehensive guide to Tanzania's mining regulatory framework — licensing, taxation, local content requirements, and environmental compliance. Updated for 2026 amendments.",
    category: "regulatory",
    pages: 64,
    date: "January 2026",
    isPremium: true,
    authors: ["Hassan Mwakasege", "Legal Advisory Team"],
  },
  {
    slug: "east-africa-fdi-comparison",
    title: "East Africa FDI Comparison 2025",
    description: "How does Tanzania stack up against Kenya, Uganda, and Rwanda for foreign investment? Comparative analysis of investment climate, incentives, and sector opportunities.",
    category: "investment",
    pages: 36,
    date: "November 2025",
    isPremium: false,
    authors: ["TBJ Research Team"],
  },
  {
    slug: "tanzania-fintech-landscape",
    title: "Tanzania Fintech Landscape 2026",
    description: "Mapping Tanzania's fintech ecosystem — from mobile money giants to emerging startups. Covers regulatory sandbox, investment activity, and growth opportunities.",
    category: "sector",
    pages: 42,
    date: "December 2025",
    isPremium: true,
    authors: ["Fatuma Salum", "Dr. Peter Kiguta"],
  },
  {
    slug: "tanzania-infrastructure-pipeline",
    title: "Tanzania Infrastructure Pipeline 2026-2030",
    description: "Complete analysis of Tanzania's infrastructure development agenda — SGR expansion, port modernization, energy projects, and urban development. Includes financing structures and contractor opportunities.",
    category: "sector",
    pages: 58,
    date: "November 2025",
    isPremium: true,
    authors: ["Hassan Mwakasege"],
  },
]

export default function ReportsPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  const today = new Date()
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const filteredReports = activeCategory === "all"
    ? reports
    : reports.filter((report) => report.category === activeCategory)

  const featuredReport = reports.find((r) => r.isFeatured)
  const otherReports = filteredReports.filter((r) => !r.isFeatured || activeCategory !== "all")

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Top Bar */}
      <div className="border-b border-stone-300">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-sm">
          <span className="text-stone-600">{formattedDate}</span>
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
            <h1 className="font-serif text-4xl md:text-5xl tracking-wide text-stone-900" style={{ fontFamily: "Crimson Text, serif" }}>
              TANZANIA BUSINESS JOURNAL
            </h1>
          </Link>
          <p className="text-sm text-stone-500 mt-1 tracking-widest uppercase">
            Intelligence for East African business
          </p>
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
            <Link href="/resources" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Resources
            </Link>
            <Link href="/reports" className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors">
              Special Reports
            </Link>
            <Link href="/timeline" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Timeline
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
            Special Reports
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            In-depth intelligence for strategic decisions. Our research team delivers comprehensive analysis on Tanzania's key sectors, investment opportunities, and regulatory landscape.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center justify-center gap-4 flex-wrap mb-12">
          {reportCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? "bg-stone-900 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Report */}
      {featuredReport && activeCategory === "all" && (
        <section className="max-w-7xl mx-auto px-4 mb-12">
          <div className="bg-[#f0ebe4] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Report Cover */}
              <div className="bg-stone-800 flex items-center justify-center p-12 relative min-h-[400px]">
                <div className="relative">
                  {/* Stylized report cover */}
                  <div className="bg-white rounded-lg shadow-2xl p-8 w-64 h-80 flex flex-col">
                    <div className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2">
                      Sector Deep Dive
                    </div>
                    <div className="font-serif text-xl font-bold text-stone-900 leading-tight mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
                      {featuredReport.title}
                    </div>
                    <div className="flex-1 space-y-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-2 bg-stone-100 rounded" style={{ width: `${100 - i * 10}%` }} />
                      ))}
                    </div>
                    <div className="pt-4 border-t border-stone-100">
                      <div className="text-xs text-stone-500">Tanzania Business Journal</div>
                      <div className="text-xs text-stone-400">{featuredReport.date}</div>
                    </div>
                  </div>
                  {/* Premium badge */}
                  {featuredReport.isPremium && (
                    <div className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      PREMIUM
                    </div>
                  )}
                  {/* New badge */}
                  {featuredReport.isNew && (
                    <div className="absolute -top-2 -left-2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      NEW
                    </div>
                  )}
                </div>
              </div>

              {/* Report Info */}
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-sm font-semibold uppercase px-3 py-1 rounded-full ${categoryColors[featuredReport.category]}`}>
                    {categoryIcons[featuredReport.category]}
                    <span className="ml-1.5">Sector Deep Dive</span>
                  </span>
                  <span className="text-stone-500 text-sm">· {featuredReport.pages} pages</span>
                </div>

                <h2 className="font-serif text-3xl font-bold text-stone-900 mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
                  {featuredReport.title}
                </h2>

                <p className="text-stone-600 mb-6 leading-relaxed">
                  {featuredReport.description}
                </p>

                {featuredReport.tableOfContents && (
                  <div className="mb-6">
                    <p className="text-sm font-medium text-stone-500 mb-2">What's inside:</p>
                    <div className="flex flex-wrap gap-2">
                      {featuredReport.tableOfContents.slice(0, 4).map((item, i) => (
                        <span key={i} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                      {featuredReport.tableOfContents.length > 4 && (
                        <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded">
                          +{featuredReport.tableOfContents.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex gap-4">
                  <Link
                    href={`/reports/${featuredReport.slug}`}
                    className="px-6 py-3 bg-stone-900 text-white rounded-lg font-semibold hover:bg-stone-800 transition-colors flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Report
                  </Link>
                  <Link
                    href={`/reports/${featuredReport.slug}#preview`}
                    className="px-6 py-3 border border-stone-300 rounded-lg text-stone-700 font-medium hover:bg-stone-50 transition-colors"
                  >
                    Preview Sample
                  </Link>
                </div>

                <p className="text-sm text-stone-500 mt-4">
                  By {featuredReport.authors.join(", ")} · {featuredReport.date}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Reports Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherReports.map((report) => (
                <ReportCard key={report.slug} report={report} />
              ))}
            </div>

            {filteredReports.length === 0 && (
              <div className="text-center py-12">
                <p className="text-stone-500">No reports found in this category.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Subscription CTA */}
            <div className="bg-stone-900 text-white rounded-lg p-6">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="w-5 h-5 text-amber-400" />
                <span className="text-amber-400 text-sm font-semibold">PREMIUM ACCESS</span>
              </div>
              <h3 className="font-serif text-xl font-bold mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
                Unlock All Reports
              </h3>
              <p className="text-stone-300 text-sm mb-4 leading-relaxed">
                Get unlimited access to 50+ in-depth reports, plus weekly analysis and exclusive deal flow.
              </p>
              <ul className="space-y-2 mb-6">
                {[
                  "Full PDF downloads",
                  "Excel data appendixes",
                  "Quarterly updates",
                  "Research team access",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-stone-300">
                    <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="#"
                className="block w-full py-3 bg-white text-stone-900 rounded-lg font-semibold text-center hover:bg-stone-100 transition-colors"
              >
                Start 7-Day Free Trial
              </Link>
              <p className="text-xs text-stone-400 text-center mt-3">
                Then $9.99/month · Cancel anytime
              </p>
            </div>

            {/* Report Stats */}
            <div className="bg-white rounded-lg border border-stone-200 p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-200" style={{ fontFamily: "Crimson Text, serif" }}>
                Report Library
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-600">Total Reports</span>
                  <span className="font-semibold text-stone-900">{reports.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Premium Reports</span>
                  <span className="font-semibold text-stone-900">{reports.filter(r => r.isPremium).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Free Reports</span>
                  <span className="font-semibold text-emerald-600">{reports.filter(r => !r.isPremium).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Total Pages</span>
                  <span className="font-semibold text-stone-900">{reports.reduce((sum, r) => sum + r.pages, 0)}+</span>
                </div>
              </div>
            </div>

            {/* Categories Quick Links */}
            <div className="bg-white rounded-lg border border-stone-200 p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-200" style={{ fontFamily: "Crimson Text, serif" }}>
                Browse by Category
              </h3>
              <div className="space-y-2">
                {reportCategories.filter(c => c.id !== "all").map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                      activeCategory === cat.id
                        ? "bg-stone-100 text-stone-900 font-medium"
                        : "text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {categoryIcons[cat.id]}
                      {cat.label}
                    </span>
                    <span className="text-xs text-stone-400">
                      {reports.filter(r => r.category === cat.id).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Request Report */}
            <div className="bg-stone-100 rounded-lg p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
                Need Custom Research?
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-4">
                Our research team can produce bespoke analysis tailored to your investment thesis or market entry strategy.
              </p>
              <Link
                href="#"
                className="block w-full py-2.5 border border-stone-300 rounded-lg text-stone-700 font-medium text-center text-sm hover:bg-white transition-colors"
              >
                Request Custom Report
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <DebugPanel />
    </div>
  )
}

function ReportCard({ report }: { report: Report }) {
  return (
    <div className="bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Cover Area */}
      <div className="relative h-48 bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center">
        {/* Stylized mini cover */}
        <div className="bg-white rounded shadow-lg p-4 w-28 h-36 flex flex-col transform group-hover:scale-105 transition-transform">
          <div className={`text-[8px] font-bold uppercase tracking-wide mb-1 ${categoryColors[report.category]?.split(" ")[0]}`}>
            {report.category.replace("-", " ")}
          </div>
          <div className="font-serif text-[10px] font-bold text-stone-900 leading-tight mb-2 line-clamp-3">
            {report.title}
          </div>
          <div className="flex-1 space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-1 bg-stone-100 rounded" style={{ width: `${100 - i * 15}%` }} />
            ))}
          </div>
          <div className="text-[7px] text-stone-400 mt-2">TBJ</div>
        </div>

        {/* Lock overlay for premium */}
        {report.isPremium && (
          <div className="absolute inset-0 bg-stone-900/5 flex items-center justify-center">
            <div className="absolute top-3 right-3">
              <Lock className="w-4 h-4 text-stone-400" />
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {report.isPremium && (
            <span className="text-[10px] font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
              Premium
            </span>
          )}
          {report.isNew && (
            <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              New
            </span>
          )}
          {!report.isPremium && (
            <span className="text-[10px] font-semibold bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">
              Free
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category & Meta */}
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded ${categoryColors[report.category]}`}>
            {report.category.replace("-", " ")}
          </span>
          <span className="text-xs text-stone-400">· {report.pages} pages</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-bold text-stone-900 mb-2 leading-tight group-hover:text-stone-600 transition-colors" style={{ fontFamily: "Crimson Text, serif" }}>
          <Link href={`/reports/${report.slug}`}>
            {report.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-stone-600 line-clamp-2 mb-4">
          {report.description}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
          <span className="text-xs text-stone-400">{report.date}</span>
          <div className="flex gap-2">
            {report.isPremium ? (
              <Link
                href={`/reports/${report.slug}`}
                className="flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Preview
              </Link>
            ) : (
              <>
                <Link
                  href={`/reports/${report.slug}`}
                  className="flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-900 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read
                </Link>
                <button className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-900 transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
