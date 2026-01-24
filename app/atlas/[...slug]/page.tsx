import Link from "next/link"
import { notFound } from "next/navigation"
import { atlas, articles } from "#site/content"
import { MDXContent } from "@/components/mdx-content"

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

const categoryColors: Record<string, string> = {
  deals: "text-blue-700",
  regulation: "text-amber-700",
  mining: "text-emerald-700",
  agriculture: "text-green-700",
  infrastructure: "text-violet-700",
  fintech: "text-indigo-700",
  tourism: "text-rose-700",
  energy: "text-orange-700",
  manufacturing: "text-cyan-700",
}

function getEntryBySlug(slugParts: string[]) {
  const fullSlug = slugParts.join('/')
  return atlas.find((entry) => entry.slug === fullSlug)
}

function getRelatedEntries(slugs?: string[]) {
  if (!slugs || slugs.length === 0) return []
  return atlas.filter((entry) => slugs.includes(entry.slug)).slice(0, 4)
}

function getRelatedArticles(category?: string) {
  if (!category) return []
  return articles
    .filter((article) => article.category === category)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4)
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export async function generateStaticParams() {
  return atlas.map((entry) => ({
    slug: entry.slug.split('/'),
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const entry = getEntryBySlug(slug)
  if (!entry) return { title: 'Entry Not Found' }

  return {
    title: `${entry.title} | Tanzania Business Atlas`,
    description: entry.summary,
    openGraph: {
      title: entry.title,
      description: entry.summary,
      type: 'article',
    },
  }
}

export default async function AtlasEntryPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const entry = getEntryBySlug(slug)

  if (!entry) {
    notFound()
  }

  const relatedEntries = getRelatedEntries(entry.relatedSlugs)
  const relatedArticles = getRelatedArticles(entry.category)
  const formattedDate = formatDate(entry.lastUpdated)

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // Structured data for SEO
  const structuredData = entry.type === 'company' || entry.type === 'institution' ? {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": entry.title,
    "description": entry.summary,
    "url": `https://tanzaniabusinessjournal.com${entry.permalink}`,
  } : null

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-stone-500">
          <Link href="/atlas" className="hover:text-stone-900 transition-colors">
            Atlas
          </Link>
          <span>/</span>
          <span className="capitalize">{entry.type}s</span>
          <span>/</span>
          <span className="text-stone-900">{entry.title}</span>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Entry Content */}
          <article className="lg:col-span-2">
            {/* Header */}
            <header className="mb-8">
              {/* Hero Image */}
              {entry.image && (
                <figure className="mb-8 -mx-4 md:mx-0">
                  <img
                    src={entry.image}
                    alt={entry.imageAlt || entry.title}
                    className="w-full h-64 md:h-80 object-cover md:rounded-lg"
                  />
                </figure>
              )}

              {/* Type & Category badges */}
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded ${typeColors[entry.type]}`}>
                  {typeLabels[entry.type]}
                </span>
                {entry.category && (
                  <span className={`text-sm font-semibold uppercase ${categoryColors[entry.category]}`}>
                    {entry.category}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1
                className="font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-6"
                style={{ fontFamily: "Crimson Text, serif" }}
              >
                {entry.title}
              </h1>

              {/* Summary */}
              <p
                className="font-serif text-xl md:text-2xl text-stone-600 leading-relaxed mb-6 italic"
                style={{ fontFamily: "Crimson Text, serif" }}
              >
                {entry.summary}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-4 pb-6 border-b border-stone-200 text-sm text-stone-500">
                <span>Last updated: {formattedDate}</span>
              </div>
            </header>

            {/* Body */}
            <div className="prose-custom">
              <MDXContent code={entry.body} />
            </div>

            {/* Newsletter CTA */}
            <div className="bg-[#f0ebe4] rounded-xl p-8 mt-12">
              <h3 className="font-serif text-xl font-bold text-stone-900 mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
                Stay informed on {entry.title}
              </h3>
              <p className="text-stone-600 mb-6">
                Get our weekly round-up delivered to your inbox — free.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 rounded-lg border border-stone-300 bg-white text-stone-900 placeholder-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-stone-800 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors text-sm whitespace-nowrap">
                  Subscribe Free
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Related Entries */}
              {relatedEntries.length > 0 && (
                <div className="bg-white border border-stone-200 rounded-lg p-6">
                  <h3
                    className="font-serif text-lg font-semibold text-stone-900 mb-4"
                    style={{ fontFamily: "Crimson Text, serif" }}
                  >
                    Related Entries
                  </h3>
                  <ul className="space-y-3">
                    {relatedEntries.map((related) => (
                      <li key={related.slug}>
                        <Link
                          href={related.permalink}
                          className="group block"
                        >
                          <span className={`text-xs font-semibold ${typeColors[related.type]} px-1.5 py-0.5 rounded`}>
                            {typeLabels[related.type]}
                          </span>
                          <p className="text-sm font-medium text-stone-900 group-hover:text-stone-600 transition-colors mt-1">
                            {related.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related News */}
              {relatedArticles.length > 0 && (
                <div className="bg-white border border-stone-200 rounded-lg p-6">
                  <h3
                    className="font-serif text-lg font-semibold text-stone-900 mb-4"
                    style={{ fontFamily: "Crimson Text, serif" }}
                  >
                    Recent News
                  </h3>
                  <ul className="space-y-4">
                    {relatedArticles.map((article) => (
                      <li key={article.slug}>
                        <Link
                          href={article.permalink}
                          className="group block"
                        >
                          <p className="text-sm font-medium text-stone-900 group-hover:text-stone-600 transition-colors leading-snug">
                            {article.headline}
                          </p>
                          <p className="text-xs text-stone-500 mt-1">
                            {formatDate(article.date)}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {entry.category && (
                    <Link
                      href={`/category/${entry.category}`}
                      className="inline-block mt-4 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
                    >
                      View all {entry.category} news →
                    </Link>
                  )}
                </div>
              )}

              {/* Back to Atlas */}
              <Link
                href="/atlas"
                className="block bg-stone-100 rounded-lg p-4 text-center text-sm font-medium text-stone-700 hover:bg-stone-200 transition-colors"
              >
                ← Back to Atlas
              </Link>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer spacer */}
      <div className="h-16" />
    </div>
  )
}
