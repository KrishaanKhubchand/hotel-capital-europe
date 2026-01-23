import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function TimelinePage() {
  const timelineEvents = [
    {
      year: "1961",
      title: "Independence",
      description:
        "Tanganyika gains independence from British colonial rule under Julius Nyerere. The new nation inherits an agricultural economy dominated by sisal, coffee, and cotton exports, with limited industrial development.",
      category: "Political",
    },
    {
      year: "1964",
      title: "United Republic of Tanzania",
      description:
        "Tanganyika and Zanzibar merge to form the United Republic of Tanzania, creating a strategic position spanning the East African coast and the mineral-rich interior.",
      category: "Political",
    },
    {
      year: "1967",
      title: "Arusha Declaration",
      description:
        "President Nyerere announces the Arusha Declaration, establishing Ujamaa (African socialism) as national policy. Banks, insurance companies, and major industries are nationalized, fundamentally reshaping the economy.",
      category: "Economic Policy",
    },
    {
      year: "1970s",
      title: "Villagization Program",
      description:
        "Mass relocation of rural populations into collective villages aims to improve agricultural productivity and service delivery. The program disrupts traditional farming patterns with lasting effects on land use.",
      category: "Agricultural",
    },
    {
      year: "1978",
      title: "Uganda-Tanzania War",
      description:
        "Tanzania successfully repels Ugandan invasion and subsequently overthrows Idi Amin's regime. The conflict strains national finances but demonstrates regional influence.",
      category: "Political",
    },
    {
      year: "1985",
      title: "Economic Liberalization Begins",
      description:
        "President Ali Hassan Mwinyi initiates economic reforms, beginning the transition from socialist policies to market-oriented economics. Private enterprise is gradually encouraged.",
      category: "Economic Reform",
    },
    {
      year: "1986",
      title: "IMF Structural Adjustment",
      description:
        "Tanzania enters structural adjustment agreements with the IMF and World Bank, implementing reforms including currency devaluation, trade liberalization, and privatization of state enterprises.",
      category: "Economic Reform",
    },
    {
      year: "1992",
      title: "Multi-Party Democracy",
      description:
        "Constitutional amendments end one-party rule, allowing opposition parties to form. The transition to multi-party democracy accompanies continued economic liberalization.",
      category: "Political",
    },
    {
      year: "1996",
      title: "Dar es Salaam Stock Exchange",
      description:
        "The DSE is established, providing a formal capital market for the first time. Early listings include Tanzania Breweries and other privatized former state enterprises.",
      category: "Financial Markets",
    },
    {
      year: "1998",
      title: "Mining Act Reforms",
      description:
        "New mining legislation attracts international investment to Tanzania's gold sector. Major players including Barrick Gold and AngloGold begin significant operations.",
      category: "Mining",
    },
    {
      year: "2000s",
      title: "Mining Boom",
      description:
        "Gold production expands rapidly, making Tanzania Africa's fourth-largest producer. Mining contributes increasingly to GDP and export earnings, though debates over benefit-sharing intensify.",
      category: "Mining",
    },
    {
      year: "2005",
      title: "Kikwete Era Begins",
      description:
        "President Jakaya Kikwete takes office, continuing economic liberalization while expanding infrastructure investment. GDP growth accelerates, averaging over 7% annually.",
      category: "Political",
    },
    {
      year: "2010",
      title: "Natural Gas Discoveries",
      description:
        "Major offshore natural gas discoveries in the Rovuma Basin position Tanzania as a potential LNG exporter. Estimates suggest reserves exceeding 50 trillion cubic feet.",
      category: "Energy",
    },
    {
      year: "2012",
      title: "Mobile Money Expansion",
      description:
        "M-Pesa and other mobile money platforms transform financial inclusion, with the majority of adults gaining access to financial services for the first time.",
      category: "Fintech",
    },
    {
      year: "2015",
      title: "Magufuli Administration",
      description:
        "President John Magufuli takes office with an anti-corruption agenda. Policies emphasize domestic industrialization, infrastructure development, and increased government revenue collection.",
      category: "Political",
    },
    {
      year: "2017",
      title: "Mining Sector Reforms",
      description:
        "New mining legislation increases state participation requirements, renegotiates major contracts, and establishes stricter local content rules. Major disputes with international miners follow.",
      category: "Mining",
    },
    {
      year: "2019",
      title: "SGR Phase 1 Completion",
      description:
        "The Dar es Salaam to Morogoro Standard Gauge Railway section opens, marking Tanzania's largest infrastructure investment. The project aims to connect the port to inland regions and neighboring countries.",
      category: "Infrastructure",
    },
    {
      year: "2020",
      title: "Barrick Resolution",
      description:
        "Tanzania and Barrick Gold reach landmark agreement creating Twiga Minerals, a 50-50 joint venture. The deal becomes a template for mining sector partnerships.",
      category: "Mining",
    },
    {
      year: "2021",
      title: "Hassan Administration",
      description:
        "President Samia Suluhu Hassan takes office, Tanzania's first female president. Policies emphasize business-friendly reforms, international engagement, and pandemic response.",
      category: "Political",
    },
    {
      year: "2022",
      title: "IMF Program",
      description:
        "Tanzania enters new IMF program supporting economic reforms and COVID-19 recovery. Focus areas include fiscal management, financial sector stability, and governance improvements.",
      category: "Economic Reform",
    },
    {
      year: "2023",
      title: "EAC Expansion",
      description:
        "East African Community admits new members, strengthening regional integration. Tanzania's position as both a coastal economy and bridge to landlocked neighbors gains strategic importance.",
      category: "Regional",
    },
    {
      year: "2024",
      title: "Manufacturing Push",
      description:
        "Special Economic Zones attract significant manufacturing investment, particularly in textiles, pharmaceuticals, and agro-processing. Government targets 40% manufacturing contribution to GDP by 2035.",
      category: "Industrial",
    },
    {
      year: "2025",
      title: "SGR Expansion Continues",
      description:
        "Standard Gauge Railway construction advances toward Mwanza and the borders with Rwanda and Burundi, positioning Tanzania as the primary logistics corridor for landlocked East African nations.",
      category: "Infrastructure",
    },
  ]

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
              <Link href="/timeline" className="text-sm text-gray-900 font-medium transition-colors">
                Timeline
              </Link>
              <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Tanzania's Economic Journey</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl">
            From independence in 1961 through socialist experimentation, structural adjustment, and the current
            era of growth and investment, Tanzania's economy has undergone dramatic transformation. This timeline
            traces the key policies, discoveries, and developments that shaped one of East Africa's largest markets.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-24 top-0 bottom-0 w-px bg-gray-300"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative pl-8 md:pl-32">
                {/* Year marker */}
                <div className="absolute left-0 md:left-16 top-1 flex items-center">
                  <div className="w-3 h-3 bg-gray-900 rounded-full border-4 border-[#faf9f7]"></div>
                  <span className="hidden md:block absolute right-full mr-4 text-sm font-medium text-gray-900 w-12 text-right">
                    {event.year}
                  </span>
                  <span className="md:hidden absolute right-full mr-3 text-xs font-medium text-gray-900">
                    {event.year}
                  </span>
                </div>

                {/* Content */}
                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <Badge
                      variant="outline"
                      className={`text-xs font-medium border ${
                        event.category === "Political"
                          ? "text-blue-700 border-blue-300 bg-blue-50"
                          : event.category === "Economic Reform"
                            ? "text-purple-700 border-purple-300 bg-purple-50"
                            : event.category === "Mining"
                              ? "text-amber-700 border-amber-300 bg-amber-50"
                              : event.category === "Infrastructure"
                                ? "text-violet-700 border-violet-300 bg-violet-50"
                                : event.category === "Energy"
                                  ? "text-orange-700 border-orange-300 bg-orange-50"
                                  : event.category === "Financial Markets"
                                    ? "text-green-700 border-green-300 bg-green-50"
                                    : event.category === "Fintech"
                                      ? "text-indigo-700 border-indigo-300 bg-indigo-50"
                                      : event.category === "Agricultural"
                                        ? "text-emerald-700 border-emerald-300 bg-emerald-50"
                                        : event.category === "Industrial"
                                          ? "text-rose-700 border-rose-300 bg-rose-50"
                                          : event.category === "Regional"
                                            ? "text-teal-700 border-teal-300 bg-teal-50"
                                            : "text-gray-600 border-gray-300"
                      }`}
                    >
                      {event.category}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-serif text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-base text-gray-600 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
          <h3 className="text-2xl font-serif text-gray-900 mb-4">Looking Ahead</h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Tanzania's economic trajectory points toward continued growth driven by infrastructure development,
            natural resource monetization, and manufacturing expansion. Key developments to watch include the
            completion of the Standard Gauge Railway network, progress on LNG development, and the government's
            industrialization agenda targeting value-added processing of agricultural and mineral resources.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Regional integration through the East African Community, the African Continental Free Trade Area,
            and bilateral partnerships positions Tanzania as a logistics and manufacturing hub serving landlocked
            neighbors and the broader African market. The combination of port access, mineral wealth, agricultural
            potential, and a large domestic market continues to attract investor interest.
          </p>
          <p className="text-base text-gray-500 italic">
            This timeline is continuously updated as Tanzania's economic story unfolds. For the latest
            developments, explore our{" "}
            <Link href="/" className="text-gray-900 hover:underline">
              current coverage
            </Link>
            .
          </p>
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
