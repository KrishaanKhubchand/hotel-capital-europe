import Link from "next/link"
import { notFound } from "next/navigation"
import { articles } from "#site/content"
import { ArticleWithPaywall } from "@/components/article-with-paywall"
import { MDXContent } from "@/components/mdx-content"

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

function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug)
}

function getRelatedArticles(slugs?: string[]) {
  if (!slugs || slugs.length === 0) return []
  return articles.filter((article) => slugs.includes(article.slug)).slice(0, 3)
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
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: 'Article Not Found' }

  return {
    title: `${article.headline} | Tanzania Business Journal`,
    description: article.deck,
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(article.relatedSlugs)
  const formattedDate = formatDate(article.date)

  // Article header component (always visible)
  const ArticleHeader = (
    <header className="mb-10">
      {/* Hero Image */}
      {article.image && (
        <figure className="mb-8 -mx-4 md:mx-0">
          <img
            src={article.image}
            alt={article.imageAlt || article.headline}
            className="w-full h-64 md:h-80 object-cover md:rounded-lg"
          />
        </figure>
      )}

      {/* Category & Type */}
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-sm font-semibold uppercase ${categoryColors[article.category] || "text-stone-600"}`}>
          {article.category}
        </span>
        <span className="text-stone-400">·</span>
        <span className="text-sm text-stone-500">{article.type}</span>
        {article.isPremium && (
          <>
            <span className="text-stone-400">·</span>
            <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
              Premium
            </span>
          </>
        )}
      </div>

      {/* Headline */}
      <h1
        className="font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-6"
        style={{ fontFamily: "Crimson Text, serif" }}
      >
        {article.headline}
      </h1>

      {/* Deck */}
      <p
        className="font-serif text-xl md:text-2xl text-stone-600 leading-relaxed mb-8 italic"
        style={{ fontFamily: "Crimson Text, serif" }}
      >
        {article.deck}
      </p>

      {/* Author & Meta */}
      <div className="flex items-center gap-4 pb-8 border-b border-stone-200">
        <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-medium">
          {article.author.name.split(" ").map(n => n[0]).join("")}
        </div>
        <div>
          <p className="font-medium text-stone-900">{article.author.name}</p>
          <p className="text-sm text-stone-500">{article.readTime} · {formattedDate}</p>
        </div>
      </div>
    </header>
  )

  // Preview content (for fade/sticky paywalls)
  const PreviewContent = (
    <article className="max-w-3xl mx-auto px-4 py-12">
      {ArticleHeader}
      <div className="prose-custom">
        <MDXContent code={article.body} preview={true} />
      </div>
    </article>
  )

  // Full content
  const FullContent = (
    <article className="max-w-3xl mx-auto px-4 py-12">
      {ArticleHeader}

      {/* Article Body */}
      <div className="prose-custom">
        <MDXContent code={article.body} />
      </div>

      {/* Author Bio Box */}
      <div className="bg-stone-100 rounded-xl p-6 mt-12">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-medium text-lg flex-shrink-0">
            {article.author.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 mb-1">{article.author.name}</h3>
            <p className="text-sm text-stone-600 mb-2">{article.author.role}</p>
            <p className="text-sm text-stone-500">
              Contact: <a href={`mailto:${article.author.email}`} className="text-stone-700 hover:underline">{article.author.email}</a>
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="bg-[#f0ebe4] rounded-xl p-8 mt-12">
        <h3 className="font-serif text-xl font-bold text-stone-900 mb-2" style={{ fontFamily: "Crimson Text, serif" }}>
          Enjoyed this piece?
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

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-bold text-stone-900 mb-6" style={{ fontFamily: "Crimson Text, serif" }}>
            Related Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/article/${related.slug}`}
                className="group bg-white rounded-lg border border-stone-200 p-5 hover:shadow-md transition-shadow"
              >
                <span className={`text-xs font-semibold uppercase ${categoryColors[related.category] || "text-stone-600"}`}>
                  {related.category}
                </span>
                <h4 className="font-serif font-semibold text-stone-900 mt-2 group-hover:text-stone-600 transition-colors leading-snug" style={{ fontFamily: "Crimson Text, serif" }}>
                  {related.headline}
                </h4>
                <p className="text-xs text-stone-400 mt-2">{formatDate(related.date)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  )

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
            <Link href="/reports" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Special Reports
            </Link>
            <Link href="/timeline" className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors">
              Timeline
            </Link>
          </div>
        </div>
      </nav>

      {/* Article with Paywall */}
      <ArticleWithPaywall
        isPremium={article.isPremium}
        previewContent={PreviewContent}
      >
        {FullContent}
      </ArticleWithPaywall>

      {/* Footer spacer */}
      <div className="h-16" />
    </div>
  )
}
