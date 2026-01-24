import Link from "next/link"
import { notFound } from "next/navigation"
import { articles, atlas } from "#site/content"

const categories = [
  { slug: 'deals', label: 'Deals & Investment', description: 'Fundraising, M&A, partnerships, and joint ventures shaping Tanzania\'s business landscape.' },
  { slug: 'mining', label: 'Mining & Resources', description: 'Gold, minerals, and natural resources driving Tanzania\'s extractive industries.' },
  { slug: 'fintech', label: 'Fintech & Banking', description: 'Digital payments, mobile money, and financial innovation transforming Tanzania.' },
  { slug: 'infrastructure', label: 'Infrastructure', description: 'Construction, transport, telecommunications, and power infrastructure development.' },
  { slug: 'agriculture', label: 'Agriculture', description: 'Farming, exports, agritech, and food security initiatives.' },
  { slug: 'regulation', label: 'Regulation & Policy', description: 'Central bank decisions, government policy, and regulatory developments.' },
  { slug: 'tourism', label: 'Tourism & Hospitality', description: 'Safari, hotels, travel, and Tanzania\'s growing tourism sector.' },
  { slug: 'energy', label: 'Energy', description: 'Solar, utilities, oil & gas, and power generation.' },
  { slug: 'manufacturing', label: 'Manufacturing', description: 'Industrial production, factories, and value-added manufacturing.' },
] as const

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

function getCategoryBySlug(slug: string) {
  return categories.find((cat) => cat.slug === slug)
}

function getCategoryArticles(slug: string) {
  return articles
    .filter((article) => article.category === slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

function getCategoryAtlasEntries(slug: string) {
  return atlas.filter((entry) => entry.category === slug)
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
  return categories.map((cat) => ({
    slug: cat.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return { title: 'Category Not Found' }

  return {
    title: `${category.label} | Tanzania Business Journal`,
    description: category.description,
    openGraph: {
      title: `${category.label} - Tanzania Business Intelligence`,
      description: category.description,
    },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const categoryArticles = getCategoryArticles(slug)
  const atlasEntries = getCategoryAtlasEntries(slug)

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
            <Link href="/atlas" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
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

      {/* Category Header */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <span className={`text-sm font-semibold uppercase ${categoryColors[slug]}`}>
            Category
          </span>
          <h1
            className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mt-2 mb-4"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            {category.label}
          </h1>
          <p className="text-lg text-stone-600 max-w-3xl">
            {category.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Articles */}
          <div className="lg:col-span-2">
            <h2
              className="font-serif text-2xl font-bold text-stone-900 mb-6"
              style={{ fontFamily: "Crimson Text, serif" }}
            >
              Latest News
            </h2>

            {categoryArticles.length > 0 ? (
              <div className="space-y-6">
                {categoryArticles.map((article, index) => (
                  <Link
                    key={article.slug}
                    href={article.permalink}
                    className={`group block bg-white border border-stone-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow ${
                      index === 0 ? 'md:flex' : ''
                    }`}
                  >
                    {index === 0 && article.image && (
                      <div className="md:w-1/3 flex-shrink-0">
                        <img
                          src={article.image}
                          alt={article.imageAlt || article.headline}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                    )}
                    <div className={`p-5 ${index === 0 ? 'md:w-2/3' : ''}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-stone-500">{article.type}</span>
                        {article.isPremium && (
                          <>
                            <span className="text-stone-300">·</span>
                            <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                              Premium
                            </span>
                          </>
                        )}
                      </div>
                      <h3
                        className={`font-serif font-semibold text-stone-900 group-hover:text-stone-600 transition-colors leading-snug mb-2 ${
                          index === 0 ? 'text-xl md:text-2xl' : 'text-lg'
                        }`}
                        style={{ fontFamily: "Crimson Text, serif" }}
                      >
                        {article.headline}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-2 mb-3">
                        {article.deck}
                      </p>
                      <p className="text-xs text-stone-500">
                        {formatDate(article.date)} · {article.readTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-lg p-12 text-center">
                <p className="text-stone-500">
                  No articles in this category yet. Check back soon.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Key Players from Atlas */}
              {atlasEntries.length > 0 && (
                <div className="bg-white border border-stone-200 rounded-lg p-6">
                  <h3
                    className="font-serif text-lg font-semibold text-stone-900 mb-4"
                    style={{ fontFamily: "Crimson Text, serif" }}
                  >
                    Key Players
                  </h3>
                  <ul className="space-y-3">
                    {atlasEntries.slice(0, 6).map((entry) => (
                      <li key={entry.slug}>
                        <Link
                          href={entry.permalink}
                          className="group block"
                        >
                          <span className={`text-xs font-semibold ${typeColors[entry.type]} px-1.5 py-0.5 rounded`}>
                            {typeLabels[entry.type]}
                          </span>
                          <p className="text-sm font-medium text-stone-900 group-hover:text-stone-600 transition-colors mt-1">
                            {entry.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/atlas"
                    className="inline-block mt-4 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
                  >
                    View full Atlas →
                  </Link>
                </div>
              )}

              {/* Other Categories */}
              <div className="bg-white border border-stone-200 rounded-lg p-6">
                <h3
                  className="font-serif text-lg font-semibold text-stone-900 mb-4"
                  style={{ fontFamily: "Crimson Text, serif" }}
                >
                  Other Categories
                </h3>
                <ul className="space-y-2">
                  {categories
                    .filter((cat) => cat.slug !== slug)
                    .map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/category/${cat.slug}`}
                          className={`text-sm font-medium hover:underline ${categoryColors[cat.slug]}`}
                        >
                          {cat.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="bg-[#f0ebe4] rounded-lg p-6">
                <h3
                  className="font-serif text-lg font-semibold text-stone-900 mb-2"
                  style={{ fontFamily: "Crimson Text, serif" }}
                >
                  Weekly Digest
                </h3>
                <p className="text-sm text-stone-600 mb-4">
                  Get {category.label.toLowerCase()} news delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 rounded border border-stone-300 bg-white text-stone-900 placeholder-stone-500 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent"
                  />
                  <button className="w-full px-4 py-2 bg-stone-800 text-white font-semibold rounded hover:bg-stone-700 transition-colors text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer spacer */}
      <div className="h-16" />
    </div>
  )
}
