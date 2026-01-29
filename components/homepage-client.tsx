"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { PublicationConfig, publications } from "@/lib/config/publications"

const defaultConfig = publications.tbj

interface Article {
  slug: string
  headline: string
  deck: string
  category: string
  type: string
  date: string
  author: { name: string; role: string; email: string }
  isPremium: boolean
  image?: string
  imageAlt?: string
}

interface Props {
  mainStories: Article[]
  sidebarStories: Article[]
  publicationConfig?: PublicationConfig
  isPreview?: boolean
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function HomepageClient({
  mainStories,
  sidebarStories,
  publicationConfig,
  isPreview = false,
}: Props) {
  const config = publicationConfig || defaultConfig
  const categories = config.categories

  // Build category colors map from config
  const categoryColors: Record<string, string> = {}
  for (const cat of categories) {
    categoryColors[cat.id] = cat.color
  }

  const [activeCategory, setActiveCategory] = useState("all")
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const createSubscriber = useMutation(api.subscribers.createSubscriber)

  const today = new Date()
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const filteredStories =
    activeCategory === "all"
      ? mainStories
      : mainStories.filter((article) => article.category === activeCategory)

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address")
      return
    }

    setIsSubmitting(true)

    try {
      const result = await createSubscriber({ email, source: "homepage" })
      // Redirect to welcome page with email
      router.push(`/welcome?email=${encodeURIComponent(email)}`)
    } catch (err) {
      setError("Something went wrong. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Preview Banner */}
      {isPreview && (
        <div className="bg-violet-600 text-white text-center py-2 text-sm font-medium">
          Preview Mode: {config.name}
          <Link href="/variations" className="ml-4 underline hover:no-underline">
            Back to Variations
          </Link>
        </div>
      )}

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
              className={`bg-${config.accentColor} text-white px-4 py-1.5 rounded hover:opacity-90 transition-opacity font-medium`}
              style={{ backgroundColor: "#1c1917" }}
            >
              Subscribe
            </Link>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <header className="border-b-4 border-stone-900">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <Link href={isPreview ? `/variations/${config.id}` : "/"}>
            <h1 className="font-serif text-4xl md:text-5xl tracking-wide text-stone-900" style={{ fontFamily: "Crimson Text, serif" }}>
              {config.name}
            </h1>
          </Link>
          <p className="text-sm text-stone-500 mt-1 tracking-widest uppercase">
            {config.tagline}
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-stone-200 sticky top-0 bg-[#faf9f7] z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-8 py-3">
            <Link href={isPreview ? `/variations/${config.id}` : "/"} className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors">
              Home
            </Link>
            <Link href={isPreview ? "#" : "/about"} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              About
            </Link>
            <Link href={isPreview ? "#" : "/resources"} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Resources
            </Link>
            <Link href={isPreview ? "#" : "/reports"} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Special Reports
            </Link>
            <Link href={isPreview ? "#" : "/timeline"} className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Timeline
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Warm Box with Two Columns */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-[#f0ebe4] rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left Column - Content */}
            <div className="lg:col-span-3 px-8 py-10 md:px-12 md:py-14">
              <h2
                className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-4 leading-tight"
                style={{ fontFamily: "Crimson Text, serif" }}
              >
                {config.heroHeadline}
              </h2>

              <p className="text-stone-600 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
                {config.heroDescription}
              </p>

              {/* Subscribe Form */}
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 rounded-lg border border-stone-300 bg-white text-stone-900 placeholder-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-stone-800 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors text-sm whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe Free"}
                </button>
              </form>

              {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
              )}

              <p className="text-stone-500 text-xs mt-4">
                {config.heroCtaSubtext}
              </p>
            </div>

            {/* Right Column - Hampton-Style Phone */}
            <div className="hidden lg:flex lg:col-span-2 items-end justify-center overflow-hidden">
              <div
                className="relative mb-[-80px]"
                style={{ transform: "rotate(6deg)" }}
              >
                {/* Phone frame - black */}
                <div className="relative w-[280px] h-[500px] bg-gradient-to-b from-stone-800 to-stone-900 rounded-[3rem] p-2 shadow-xl border border-stone-700">
                  {/* Side buttons */}
                  <div className="absolute -left-1 top-24 w-1 h-8 bg-stone-700 rounded-l-sm" />
                  <div className="absolute -left-1 top-36 w-1 h-12 bg-stone-700 rounded-l-sm" />
                  <div className="absolute -right-1 top-28 w-1 h-16 bg-stone-700 rounded-r-sm" />

                  {/* Dynamic Island / Notch area */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-stone-900 rounded-full z-10" />

                  {/* Screen */}
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Newsletter header - dark with cream text */}
                    <div className="bg-stone-900 px-6 py-8 pt-12 text-center">
                      <h3
                        className="text-lg font-bold tracking-wide text-[#d4c5a9]"
                        style={{ fontFamily: "Crimson Text, serif" }}
                      >
                        {config.name.split(" ").slice(0, 3).join(" ")}
                      </h3>
                    </div>

                    {/* Newsletter content */}
                    <div className="px-5 py-6">
                      <p
                        className="text-base font-semibold text-stone-900 mb-3 leading-snug"
                        style={{ fontFamily: "Crimson Text, serif" }}
                      >
                        {config.phoneContent.welcomeText}
                      </p>

                      <p className="text-sm text-stone-600 leading-relaxed mb-4">
                        {config.phoneContent.description}
                      </p>

                      <p className="text-sm text-stone-600 leading-relaxed">
                        {config.phoneContent.highlight}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="mb-6">
          {/* Category Filter - Left aligned */}
          <div className="flex items-center gap-6 border-b border-stone-200 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`pb-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                  activeCategory === cat.id
                    ? "text-stone-900"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Stories Column */}
          <div className="lg:col-span-2 space-y-6">
            {filteredStories.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex">
                  <div className="flex-1 p-5">
                    {/* Category & Meta */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold uppercase ${categoryColors[article.category] || "text-stone-700"}`}>
                          {article.category === "mining" ? "Mining" : article.category === "fintech" ? "Fintech" : article.category}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-sm text-stone-500">{article.type}</span>
                      </div>
                      <span className="text-sm text-stone-400">{formatDate(article.date)}</span>
                    </div>

                    {/* Headline */}
                    <h2 className="font-serif text-xl md:text-2xl font-bold text-stone-900 mb-3 leading-tight" style={{ fontFamily: "Crimson Text, serif" }}>
                      <Link href={isPreview ? "#" : `/article/${article.slug}`} className="hover:text-stone-600 transition-colors">
                        {article.headline}
                      </Link>
                    </h2>

                    {/* Summary */}
                    <p className="text-stone-600 text-sm leading-relaxed mb-4">
                      {article.deck}
                    </p>

                    {/* Author & Premium Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-stone-500 uppercase tracking-wide">
                        By {article.author.name}
                      </span>
                      {article.isPremium && (
                        <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                          Premium
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Image */}
                  <div className="hidden sm:block w-40 md:w-48 flex-shrink-0 relative">
                    {article.image ? (
                      <Image
                        src={article.image}
                        alt={article.imageAlt || article.headline}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full bg-stone-200" />
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Load More */}
            <div className="text-center pt-4">
              <button className="text-stone-600 hover:text-stone-900 font-medium text-sm transition-colors">
                Load more stories →
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Deep Dives Section */}
            <div className="bg-white rounded-lg border border-stone-200 p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-200" style={{ fontFamily: "Crimson Text, serif" }}>
                Deep Dives
              </h3>
              <div className="space-y-4">
                {sidebarStories.map((article) => (
                  <div key={article.slug} className="group">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-semibold uppercase ${categoryColors[article.category] || "text-stone-700"}`}>
                        {article.category}
                      </span>
                      {article.isPremium && (
                        <span className="text-[10px] font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                          Premium
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif font-semibold text-stone-900 group-hover:text-stone-600 cursor-pointer transition-colors leading-snug" style={{ fontFamily: "Crimson Text, serif" }}>
                      <Link href={isPreview ? "#" : `/article/${article.slug}`}>
                        {article.headline}
                      </Link>
                    </h4>
                    <span className="text-xs text-stone-400">{formatDate(article.date)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Pulse */}
            <div className="bg-white rounded-lg border border-stone-200 p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4 pb-2 border-b border-stone-200" style={{ fontFamily: "Crimson Text, serif" }}>
                Market Pulse
              </h3>
              <div className="space-y-3 text-sm">
                {config.marketPulse.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="text-stone-600">{item.label}</span>
                    <span className={`font-semibold ${item.change?.startsWith("+") ? "text-emerald-600" : "text-stone-900"}`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* About Box */}
            <div className="bg-stone-100 rounded-lg p-5">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
                About {config.name.split(" ").slice(0, 2).join(" ")}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {config.aboutText}
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
