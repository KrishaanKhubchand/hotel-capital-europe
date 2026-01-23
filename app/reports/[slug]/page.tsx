"use client"

import { useState } from "react"
import Link from "next/link"
import { Lock, Download, BookOpen, Check, ChevronRight, Clock, FileBarChart, Users } from "lucide-react"
import { DebugPanel } from "@/components/debug-panel"

interface Report {
  slug: string
  title: string
  description: string
  category: string
  pages: number
  date: string
  isPremium: boolean
  isNew?: boolean
  authors: { name: string; role: string }[]
  readTime: string
  tableOfContents: { title: string; page: number }[]
  executiveSummary: string
  previewContent: string
  fullContent?: string
}

const reports: Record<string, Report> = {
  "tanzania-mining-sector-2026": {
    slug: "tanzania-mining-sector-2026",
    title: "Tanzania Mining Sector Report 2026",
    description: "The definitive analysis of Tanzania's mining landscape — from Geita's gold expansion to emerging rare earth opportunities. Includes 5-year production forecasts, regulatory analysis, and investment thesis.",
    category: "Sector Deep Dive",
    pages: 52,
    date: "January 2026",
    isPremium: true,
    isNew: true,
    readTime: "45 min read",
    authors: [
      { name: "Joseph Mwenda", role: "Senior Reporter, Mining & Resources" },
      { name: "Dr. Amina Kassim", role: "Research Director" },
    ],
    tableOfContents: [
      { title: "Executive Summary", page: 3 },
      { title: "Market Overview & Key Metrics", page: 6 },
      { title: "Gold Production & Outlook", page: 12 },
      { title: "Major Players & Competitive Landscape", page: 18 },
      { title: "Tanzanite & Precious Gemstones", page: 24 },
      { title: "Rare Earth & Strategic Minerals", page: 28 },
      { title: "Regulatory Framework Analysis", page: 34 },
      { title: "Local Content & Community Relations", page: 40 },
      { title: "Investment Thesis & Valuation", page: 44 },
      { title: "Risk Assessment & Mitigation", page: 48 },
      { title: "Appendix: Data Tables", page: 50 },
    ],
    executiveSummary: `Tanzania's mining sector stands at an inflection point. Following years of regulatory reform and renewed government engagement with international investors, the sector is poised for a significant expansion phase that could see annual production value exceed $4 billion by 2030.

This report provides a comprehensive analysis of Tanzania's mining landscape, with particular focus on:

• Gold production outlook and major project expansions
• Emerging opportunities in rare earth elements and strategic minerals
• Regulatory environment and investor considerations
• Valuation frameworks for sector participants

Our analysis indicates that Tanzania offers one of Africa's most attractive mining investment profiles, combining world-class geology with improving governance and infrastructure.`,
    previewContent: `## Market Overview

Tanzania ranks as Africa's fourth-largest gold producer, with 2025 output of approximately 52 tonnes valued at $3.4 billion. The sector contributes roughly 5% of GDP and accounts for over 40% of total export earnings.

The past three years have witnessed a fundamental shift in the operating environment. Following the 2017-2020 period of regulatory uncertainty, the government has established a more predictable framework that balances state participation with investor protections.

### Key Metrics (2025)

| Metric | Value | YoY Change |
|--------|-------|------------|
| Gold Production | 52.3 tonnes | +8.2% |
| Export Value | $3.4B | +12.1% |
| Employment (formal) | 15,200 | +5.4% |
| Exploration Spending | $180M | +24.3% |

The surge in exploration spending is particularly noteworthy, indicating renewed confidence from both major producers and junior explorers.

## Gold Production & Outlook

Tanzania's gold production is dominated by three major operations: Geita (Barrick), North Mara (Barrick), and Bulyanhulu (Barrick). Together, these mines account for approximately 85% of national output.

### Geita Gold Mine

Geita remains Tanzania's flagship gold operation, producing approximately 500,000 ounces annually. The January 2026 announcement of a $500 million expansion signals Barrick's long-term commitment to the asset...`,
  },
  "tanzania-economic-outlook-q1-2026": {
    slug: "tanzania-economic-outlook-q1-2026",
    title: "Tanzania Economic Outlook Q1 2026",
    description: "Comprehensive quarterly analysis of Tanzania's macroeconomic performance, fiscal policy, and sector-by-sector growth drivers.",
    category: "Quarterly Outlook",
    pages: 38,
    date: "January 2026",
    isPremium: true,
    readTime: "30 min read",
    authors: [
      { name: "Grace Kimaro", role: "Economics Correspondent" },
      { name: "Dr. Honest Ngowi", role: "Contributing Analyst" },
    ],
    tableOfContents: [
      { title: "Executive Summary", page: 3 },
      { title: "GDP Growth & Composition", page: 5 },
      { title: "Inflation & Monetary Policy", page: 10 },
      { title: "Fiscal Position & Outlook", page: 15 },
      { title: "Trade & Current Account", page: 20 },
      { title: "Sector-by-Sector Analysis", page: 24 },
      { title: "Risk Assessment", page: 34 },
      { title: "Forecast Tables", page: 36 },
    ],
    executiveSummary: `Tanzania enters 2026 with solid macroeconomic fundamentals and improving growth momentum. GDP growth is projected at 5.6% for the year, supported by infrastructure investment, tourism recovery, and strong agricultural exports.

Key findings:
• Inflation remains contained at 4.2%, within the BoT's 3-5% target range
• The fiscal deficit has narrowed to 3.2% of GDP
• Foreign reserves provide 5.2 months of import cover
• The shilling has depreciated only 3% against USD over the past year`,
    previewContent: `## GDP Growth & Drivers

Tanzania's economy demonstrated resilience in 2025, with GDP growth reaching an estimated 5.4% — the strongest performance since 2019. This momentum is expected to continue into 2026, with our baseline forecast of 5.6% growth.

The composition of growth has shifted meaningfully over the past two years. While services remain the largest sector, industry and particularly construction have gained share...`,
  },
  "east-africa-fdi-comparison": {
    slug: "east-africa-fdi-comparison",
    title: "East Africa FDI Comparison 2025",
    description: "How does Tanzania stack up against Kenya, Uganda, and Rwanda for foreign investment? Comparative analysis of investment climate.",
    category: "Investment Guide",
    pages: 36,
    date: "November 2025",
    isPremium: false,
    readTime: "25 min read",
    authors: [
      { name: "TBJ Research Team", role: "Research" },
    ],
    tableOfContents: [
      { title: "Executive Summary", page: 2 },
      { title: "FDI Flows Overview", page: 4 },
      { title: "Country Profiles", page: 8 },
      { title: "Sector Comparison", page: 18 },
      { title: "Regulatory Benchmarking", page: 24 },
      { title: "Investment Incentives", page: 28 },
      { title: "Recommendations", page: 32 },
    ],
    executiveSummary: `East Africa continues to attract significant foreign direct investment, with combined inflows to the four major economies exceeding $5 billion in 2025. This report provides a comparative analysis of investment climate, regulatory environment, and sector opportunities across Tanzania, Kenya, Uganda, and Rwanda.`,
    previewContent: `## Regional FDI Overview

East Africa has emerged as one of the continent's most dynamic investment destinations. Combined FDI inflows to Kenya, Tanzania, Uganda, and Rwanda reached $5.2 billion in 2025, representing a 15% increase from the previous year.

Tanzania captured the largest share at $1.8 billion, followed by Kenya at $1.6 billion...`,
  },
}

const categoryColors: Record<string, string> = {
  "Sector Deep Dive": "text-emerald-700 bg-emerald-50",
  "Quarterly Outlook": "text-blue-700 bg-blue-50",
  "Investment Guide": "text-violet-700 bg-violet-50",
  "Regulatory Guide": "text-amber-700 bg-amber-50",
  "Deal Tracker": "text-rose-700 bg-rose-50",
}

export default function ReportDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const report = reports[slug]
  const [showPaywall, setShowPaywall] = useState(true)

  if (!report) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-stone-900 mb-4">Report not found</h1>
          <Link href="/reports" className="text-stone-600 hover:text-stone-900 underline">
            ← Back to Special Reports
          </Link>
        </div>
      </div>
    )
  }

  const today = new Date()
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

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

      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <Link href="/reports" className="hover:text-stone-900 transition-colors">
            Special Reports
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-stone-700">{report.category}</span>
        </div>
      </div>

      {/* Report Header */}
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-10">
          {/* Category & Meta */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className={`text-sm font-semibold uppercase px-3 py-1 rounded-full ${categoryColors[report.category] || "bg-stone-100 text-stone-600"}`}>
              {report.category}
            </span>
            {report.isPremium && (
              <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                Premium Report
              </span>
            )}
            {report.isNew && (
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                New
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className="font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-6"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            {report.title}
          </h1>

          {/* Description */}
          <p
            className="font-serif text-xl md:text-2xl text-stone-600 leading-relaxed mb-8"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            {report.description}
          </p>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-stone-200 text-sm">
            <div className="flex items-center gap-2 text-stone-500">
              <FileBarChart className="w-4 h-4" />
              <span>{report.pages} pages</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <Clock className="w-4 h-4" />
              <span>{report.readTime}</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <Users className="w-4 h-4" />
              <span>{report.authors.map(a => a.name).join(", ")}</span>
            </div>
          </div>

          {/* Authors */}
          <div className="flex flex-wrap gap-6 py-6 border-b border-stone-200">
            {report.authors.map((author, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-medium text-sm">
                  {author.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-medium text-stone-900 text-sm">{author.name}</p>
                  <p className="text-xs text-stone-500">{author.role}</p>
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Download/Access Buttons (for non-premium or subscribed) */}
        {!report.isPremium && (
          <div className="flex gap-4 mb-10">
            <button className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-lg font-semibold hover:bg-stone-800 transition-colors">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
            <button className="flex items-center gap-2 px-6 py-3 border border-stone-300 rounded-lg text-stone-700 font-medium hover:bg-stone-50 transition-colors">
              <BookOpen className="w-4 h-4" />
              Read Online
            </button>
          </div>
        )}

        {/* Table of Contents */}
        <div className="bg-stone-100 rounded-xl p-6 mb-10">
          <h2 className="font-serif text-xl font-bold text-stone-900 mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
            Table of Contents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {report.tableOfContents.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-stone-200/50 transition-colors"
              >
                <span className="text-stone-700">{item.title}</span>
                <span className="text-stone-400 text-sm">p. {item.page}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-stone-900 mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
            Executive Summary
          </h2>
          <div className="bg-white border border-stone-200 rounded-xl p-6">
            <div className="prose prose-stone max-w-none">
              {report.executiveSummary.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-stone-700 leading-relaxed mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="prose-custom">
          <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6" style={{ fontFamily: "Crimson Text, serif" }}>
            Report Preview
          </h2>
          {report.previewContent.split("\n\n").map((paragraph, i) => {
            if (paragraph.startsWith("## ")) {
              return (
                <h3 key={i} className="font-serif text-xl font-bold text-stone-900 mt-8 mb-4" style={{ fontFamily: "Crimson Text, serif" }}>
                  {paragraph.replace("## ", "")}
                </h3>
              )
            }
            if (paragraph.startsWith("### ")) {
              return (
                <h4 key={i} className="font-serif text-lg font-bold text-stone-800 mt-6 mb-3" style={{ fontFamily: "Crimson Text, serif" }}>
                  {paragraph.replace("### ", "")}
                </h4>
              )
            }
            if (paragraph.startsWith("|")) {
              // Simple table rendering
              const rows = paragraph.split("\n").filter(r => r.trim())
              return (
                <div key={i} className="my-6 overflow-x-auto">
                  <table className="w-full text-sm">
                    <tbody>
                      {rows.map((row, ri) => {
                        if (row.includes("---")) return null
                        const cells = row.split("|").filter(c => c.trim())
                        const Tag = ri === 0 ? "th" : "td"
                        return (
                          <tr key={ri} className={ri === 0 ? "bg-stone-100" : "border-b border-stone-100"}>
                            {cells.map((cell, ci) => (
                              <Tag key={ci} className={`py-2 px-3 text-left ${ri === 0 ? "font-semibold text-stone-900" : "text-stone-700"}`}>
                                {cell.trim()}
                              </Tag>
                            ))}
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )
            }
            return (
              <p key={i} className="text-lg text-stone-700 leading-relaxed mb-6">
                {paragraph}
              </p>
            )
          })}
        </div>

        {/* Paywall Section (for premium reports) */}
        {report.isPremium && showPaywall && (
          <div className="relative mt-8">
            {/* Gradient fade overlay */}
            <div
              className="absolute -top-32 left-0 right-0 h-32 pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, transparent 0%, #faf9f7 80%)"
              }}
            />

            {/* Blurred content behind */}
            <div className="absolute inset-x-0 top-0 px-4 pointer-events-none select-none overflow-hidden" aria-hidden="true">
              <div className="max-w-3xl mx-auto space-y-4 blur-[6px] opacity-30 pt-4">
                <p className="text-stone-800 leading-relaxed">
                  The expansion at Geita represents the largest single investment in Tanzania's mining sector since the regulatory reforms of 2021. Barrick's commitment signals not only confidence in the asset but in the broader operating environment.
                </p>
                <p className="text-stone-800 leading-relaxed">
                  Our analysis of the Geita expansion suggests an NPV of approximately $2.3 billion at spot gold prices, with potential upside from exploration success at deeper ore bodies.
                </p>
                <p className="text-stone-800 leading-relaxed">
                  Beyond Geita, Tanzania's gold sector offers multiple investment opportunities. North Mara and Bulyanhulu continue to generate strong cash flows, while several junior explorers are advancing promising projects.
                </p>
              </div>
            </div>

            {/* Paywall Card */}
            <div className="relative z-10 pt-8">
              <div className="max-w-lg mx-auto">
                <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-2xl shadow-stone-400/20">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Lock className="w-5 h-5 text-amber-600" />
                    <span className="text-amber-600 text-sm font-semibold uppercase tracking-wide">Premium Content</span>
                  </div>

                  <h2
                    className="font-serif text-2xl md:text-3xl font-bold text-stone-900 text-center mb-3 leading-tight"
                    style={{ fontFamily: "Crimson Text, serif" }}
                  >
                    Continue reading this report
                  </h2>

                  <p className="text-stone-600 text-center mb-8">
                    Get full access to this {report.pages}-page report and our entire library of premium research.
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {[
                      "Full report download (PDF)",
                      "Excel data appendix",
                      "50+ premium reports library",
                      "Weekly analysis & updates",
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </div>
                        <span className="text-stone-600 text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Options */}
                  <div className="space-y-3 mb-6">
                    <button className="w-full text-left p-4 rounded-xl border-2 bg-stone-50 border-stone-800">
                      <div className="font-semibold text-stone-900">
                        7-Day Free Trial
                      </div>
                      <div className="text-stone-500 text-sm">
                        Then $9.99/month · Cancel anytime
                      </div>
                    </button>

                    <button className="w-full text-left p-4 rounded-xl border-2 bg-white border-stone-200 hover:border-stone-300 relative">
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
                    Start Free Trial
                    <ChevronRight className="w-5 h-5" />
                  </Link>

                  <p className="text-center text-stone-400 text-xs mt-4">
                    No payment required for trial. Cancel anytime.
                  </p>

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
        )}

        {/* Related Reports (visible for all) */}
        <div className="mt-16 pt-8 border-t border-stone-200">
          <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6" style={{ fontFamily: "Crimson Text, serif" }}>
            Related Reports
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.values(reports)
              .filter(r => r.slug !== report.slug)
              .slice(0, 2)
              .map((related) => (
                <Link
                  key={related.slug}
                  href={`/reports/${related.slug}`}
                  className="group bg-white rounded-lg border border-stone-200 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded ${categoryColors[related.category] || "bg-stone-100 text-stone-600"}`}>
                      {related.category}
                    </span>
                    {related.isPremium && (
                      <Lock className="w-3 h-3 text-stone-400" />
                    )}
                  </div>
                  <h4 className="font-serif font-semibold text-stone-900 group-hover:text-stone-600 transition-colors leading-snug mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
                    {related.title}
                  </h4>
                  <p className="text-sm text-stone-500 line-clamp-2">{related.description}</p>
                  <p className="text-xs text-stone-400 mt-3">{related.date} · {related.pages} pages</p>
                </Link>
              ))}
          </div>
        </div>
      </article>

      <DebugPanel />
    </div>
  )
}
