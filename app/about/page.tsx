import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <header className="bg-[#faf9f7] border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-serif text-gray-900">
              Tanzania Business Journal
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
              <Link href="/resources" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Resources
              </Link>
              <Link href="/reports" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Special Reports
              </Link>
              <Link href="/timeline" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Timeline
              </Link>
              <Link href="/about" className="text-sm text-gray-900 font-medium transition-colors">
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">About Tanzania Business Journal</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            The premier weekly publication for business professionals, investors, and policymakers navigating
            Tanzania's dynamic economy and East Africa's rapidly evolving markets.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              <em>Tanzania Business Journal</em> was founded to serve the growing community of professionals
              who recognize Tanzania's emergence as one of Africa's most promising investment destinations.
              From Dar es Salaam's financial district to the mining operations of Lake Victoria to the
              agricultural heartlands of the Southern Highlands, we cover the stories that matter.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              We believe that accurate, timely business intelligence is essential for Tanzania's continued
              development. Through rigorous reporting, exclusive interviews, and data-driven analysis,
              we connect local enterprises with international capital, help policymakers understand
              market dynamics, and provide investors with the insights they need to navigate this
              exciting market.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">What We Cover</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Deals & Investment</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  M&A transactions, private equity investments, fundraising rounds, and joint ventures.
                  We track capital flows into Tanzania from international investors, development finance
                  institutions, and regional players across East Africa.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Regulation & Policy</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Changes from the Tanzania Revenue Authority, Bank of Tanzania directives, mining
                  regulations, land policy, and the regulatory frameworks shaping business operations.
                  We also cover East African Community developments affecting cross-border trade.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Mining & Resources</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Gold mining operations, tanzanite production, natural gas developments, and emerging
                  rare earth and graphite projects. We cover the full value chain from exploration to
                  processing and export.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Agriculture & Agribusiness</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  From smallholder farming to large-scale commercial agriculture, covering cashews,
                  coffee, tea, sisal, tobacco, and the growing horticulture export sector. We track
                  agricultural finance, processing investments, and market access developments.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Infrastructure & Energy</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  The Standard Gauge Railway, port developments at Dar es Salaam and Bagamoyo, road
                  networks, power generation projects, and the transmission infrastructure connecting
                  Tanzania's economy to regional markets.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Fintech & Technology</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Mobile money innovation, digital banking, payment systems, and the tech startups
                  transforming how Tanzanians access financial services. We cover funding rounds,
                  partnerships, and regulatory developments in the digital economy.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Tourism & Hospitality</h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Safari tourism, beach resorts, the MICE segment, and aviation developments.
                  We track hotel investments, visitor statistics, conservation partnerships,
                  and the policy frameworks supporting sustainable tourism growth.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Our Standards</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Every article in <em>Tanzania Business Journal</em> is reported with accuracy and fairness.
              We conduct original interviews, verify claims with multiple sources, and provide context
              that helps readers understand the significance of developments. Our independence ensures
              our coverage serves readers, not sponsors.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are committed to covering Tanzania's business landscape comprehensively—the challenges
              as well as the opportunities, the setbacks as well as the successes. We believe honest,
              rigorous journalism serves the long-term interests of Tanzania's business community.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Get Involved</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              <em>Tanzania Business Journal</em> welcomes contributions from business leaders, investors,
              analysts, and professionals with insights into Tanzania's economy. We're particularly
              interested in deal announcements, market analysis, and perspectives on sector developments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#"
                className="inline-flex items-center px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
              >
                Submit a Story
              </Link>
              <Link
                href="#"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Advertise
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Contact</h2>
            <div className="space-y-3 text-base text-gray-600">
              <p>
                <strong className="text-gray-900">Editorial:</strong>{" "}
                <a href="mailto:editorial@tanzaniabusinessjournal.com" className="hover:text-gray-900">
                  editorial@tanzaniabusinessjournal.com
                </a>
              </p>
              <p>
                <strong className="text-gray-900">Subscriptions:</strong>{" "}
                <a href="mailto:subscribe@tanzaniabusinessjournal.com" className="hover:text-gray-900">
                  subscribe@tanzaniabusinessjournal.com
                </a>
              </p>
              <p>
                <strong className="text-gray-900">General Inquiries:</strong>{" "}
                <a href="mailto:info@tanzaniabusinessjournal.com" className="hover:text-gray-900">
                  info@tanzaniabusinessjournal.com
                </a>
              </p>
              <p>
                <strong className="text-gray-900">Office:</strong>{" "}
                Dar es Salaam, Tanzania
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">© 2026 Tanzania Business Journal</p>
            <div className="flex items-center space-x-6">
              <Link href="/about" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                About
              </Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Contact
              </Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
