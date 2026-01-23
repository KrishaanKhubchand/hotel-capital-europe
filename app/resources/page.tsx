import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function ResourcesPage() {
  const books = [
    {
      title: "Tanzania: The Path to Prosperity",
      author: "Benno Ndulu et al.",
      description:
        "Comprehensive analysis of Tanzania's economic development from independence through the 2010s, examining policies, institutions, and growth drivers that shaped the modern economy.",
      category: "Economic History",
    },
    {
      title: "The Political Economy of Tanzania",
      author: "Michael F. Lofchie",
      description:
        "Essential reading on how political decisions have shaped Tanzania's economic trajectory, from the Arusha Declaration through structural adjustment to market liberalization.",
      category: "Political Economy",
    },
    {
      title: "Emerging Africa: How the Global Economy's 'Last Frontier' Can Prosper and Matter",
      author: "Kingsley Moghalu",
      description:
        "Forward-looking analysis of Africa's economic potential with significant coverage of East African markets including Tanzania's role in regional integration.",
      category: "Regional Development",
    },
    {
      title: "The Bottom Billion",
      author: "Paul Collier",
      description:
        "While covering global development challenges, offers crucial insights into the structural issues facing economies like Tanzania and pathways to sustainable growth.",
      category: "Development Economics",
    },
    {
      title: "Africa Rising: How 900 Million African Consumers Offer More Than You Think",
      author: "Vijay Mahajan",
      description:
        "Market-focused analysis of African consumer trends with relevance to understanding Tanzania's growing middle class and domestic consumption patterns.",
      category: "Market Analysis",
    },
  ]

  const reports = [
    {
      title: "Tanzania Economic Update",
      author: "World Bank Group",
      publication: "Biannual Report",
      description:
        "Comprehensive analysis of Tanzania's macroeconomic performance, fiscal policy, and development priorities, with sector-specific deep dives.",
      url: "#",
    },
    {
      title: "East Africa Economic Outlook",
      author: "African Development Bank",
      publication: "Annual Report",
      description:
        "Regional perspective on East African economies including Tanzania's role in the EAC and prospects for cross-border trade and investment.",
      url: "#",
    },
    {
      title: "Tanzania Investment Climate Statement",
      author: "U.S. Department of State",
      publication: "Annual Report",
      description:
        "Detailed assessment of Tanzania's investment environment, regulatory framework, and market access considerations for foreign investors.",
      url: "#",
    },
    {
      title: "Doing Business: Tanzania",
      author: "World Bank (Historical)",
      publication: "Business Environment Assessment",
      description:
        "Benchmarking of Tanzania's business regulations and their effect on domestic firms and foreign investors.",
      url: "#",
    },
  ]

  const podcasts = [
    {
      title: "Africa Business Radio",
      host: "ABR Network",
      description:
        "Regular coverage of East African business developments including Tanzania market updates, interviews with business leaders, and investment analysis.",
      category: "Business",
    },
    {
      title: "The East African Podcast",
      host: "The EastAfrican",
      description:
        "Weekly discussions on East African Community developments, cross-border trade, and regional business stories affecting Tanzania.",
      category: "Regional",
    },
    {
      title: "African Tech Roundup",
      host: "ATR",
      description:
        "Coverage of African tech ecosystems with regular features on Tanzania's fintech sector, startup scene, and digital economy developments.",
      category: "Technology",
    },
    {
      title: "Mining Indaba Podcast",
      host: "Mining Indaba",
      description:
        "Industry perspectives on African mining developments with coverage of Tanzania's gold, tanzanite, and emerging mineral sectors.",
      category: "Mining",
    },
  ]

  const newsletters = [
    {
      title: "The EastAfrican",
      author: "Nation Media Group",
      description:
        "Leading regional business newspaper covering Tanzania, Kenya, Uganda, and Rwanda with daily business news and weekly analysis.",
      frequency: "Daily/Weekly",
    },
    {
      title: "Africa Briefing",
      author: "The Africa Report",
      description:
        "Pan-African coverage with regular features on Tanzania's economy, politics, and key business developments.",
      frequency: "Daily",
    },
    {
      title: "TanzaniaInvest Newsletter",
      author: "TanzaniaInvest",
      description:
        "Focused coverage of investment opportunities, sector developments, and market analysis specific to Tanzania.",
      frequency: "Weekly",
    },
    {
      title: "African Business Magazine",
      author: "IC Publications",
      description:
        "Long-running publication covering African business with regular Tanzania features on major deals and market developments.",
      frequency: "Monthly",
    },
  ]

  const institutions = [
    {
      title: "Bank of Tanzania",
      description: "Central bank publications, monetary policy reports, and financial sector statistics.",
      url: "#",
    },
    {
      title: "Tanzania Revenue Authority",
      description: "Tax regulations, compliance guidance, and revenue statistics essential for business planning.",
      url: "#",
    },
    {
      title: "Tanzania Investment Centre",
      description: "Investment promotion agency with sector guides, incentive information, and investor support services.",
      url: "#",
    },
    {
      title: "National Bureau of Statistics",
      description: "Official economic statistics, GDP data, trade figures, and demographic information.",
      url: "#",
    },
    {
      title: "Dar es Salaam Stock Exchange",
      description: "Listed company information, market data, and equity market developments.",
      url: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <header className="bg-[#faf9f7] border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-serif text-gray-900 hover:text-gray-600 transition-colors">
              Tanzania Business Journal
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Home
              </Link>
              <Link href="/resources" className="text-gray-900 font-medium">
                Resources
              </Link>
              <Link href="/reports" className="text-gray-600 hover:text-gray-900 transition-colors">
                Special Reports
              </Link>
              <Link href="/timeline" className="text-gray-600 hover:text-gray-900 transition-colors">
                Timeline
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif text-gray-900 mb-4">Resources</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A curated collection of essential books, reports, podcasts, and data sources for understanding
            Tanzania's business landscape and investment opportunities across East Africa.
          </p>
        </div>

        {/* Books Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">Essential Reading</h2>
          <div className="space-y-8">
            {books.map((book, index) => (
              <article key={index} className="group">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-600 transition-colors">
                    {book.title}
                  </h3>
                  <Badge variant="outline" className="text-xs font-medium text-gray-600 border-gray-300 ml-4">
                    {book.category}
                  </Badge>
                </div>
                <p className="text-gray-600 mb-2">{book.author}</p>
                <p className="text-gray-600 leading-relaxed">{book.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Reports Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">Key Reports & Analysis</h2>
          <div className="space-y-8">
            {reports.map((report, index) => (
              <article key={index} className="group">
                <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-600 transition-colors mb-2">
                  <Link href={report.url}>{report.title}</Link>
                </h3>
                <p className="text-gray-600 mb-2">
                  {report.author} • <span className="text-gray-500">{report.publication}</span>
                </p>
                <p className="text-gray-600 leading-relaxed">{report.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Podcasts Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">Podcasts</h2>
          <div className="space-y-8">
            {podcasts.map((podcast, index) => (
              <article key={index} className="group">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-600 transition-colors">
                    {podcast.title}
                  </h3>
                  <Badge variant="outline" className="text-xs font-medium text-gray-600 border-gray-300 ml-4">
                    {podcast.category}
                  </Badge>
                </div>
                <p className="text-gray-600 mb-2">Hosted by {podcast.host}</p>
                <p className="text-gray-600 leading-relaxed">{podcast.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletters Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">News Sources</h2>
          <div className="space-y-8">
            {newsletters.map((newsletter, index) => (
              <article key={index} className="group">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-600 transition-colors">
                    {newsletter.title}
                  </h3>
                  <Badge variant="outline" className="text-xs font-medium text-gray-600 border-gray-300 ml-4">
                    {newsletter.frequency}
                  </Badge>
                </div>
                <p className="text-gray-600 mb-2">{newsletter.author}</p>
                <p className="text-gray-600 leading-relaxed">{newsletter.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Institutions Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-200">Official Sources</h2>
          <div className="space-y-6">
            {institutions.map((institution, index) => (
              <article key={index} className="group">
                <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-600 transition-colors mb-2">
                  <Link href={institution.url}>{institution.title}</Link>
                </h3>
                <p className="text-gray-600 leading-relaxed">{institution.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Submission CTA */}
        <div className="bg-[#f5f4f2] rounded-lg p-8 text-center">
          <h3 className="text-2xl font-serif text-gray-900 mb-4">Have a Resource to Recommend?</h3>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            We're always looking to expand our collection with valuable resources for professionals
            working in Tanzania and East Africa.
          </p>
          <Link
            href="#"
            className="inline-block bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-md transition-colors"
          >
            Submit a Resource
          </Link>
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
