export interface PublicationConfig {
  id: string
  name: string
  tagline: string
  heroHeadline: string
  heroDescription: string
  heroCtaSubtext: string
  categories: Array<{
    id: string
    label: string
    color: string
  }>
  marketPulse: Array<{
    label: string
    value: string
    change?: string
  }>
  accentColor: string
  // Phone mockup content
  phoneContent: {
    welcomeText: string
    description: string
    highlight: string
  }
  // About box
  aboutText: string
}

export const publications: Record<string, PublicationConfig> = {
  tbj: {
    id: "tbj",
    name: "TANZANIA BUSINESS JOURNAL",
    tagline: "Intelligence for East African business",
    heroHeadline: "The weekly round-up for Tanzania business professionals",
    heroDescription:
      "Get the free weekly email covering deals, regulation, mining, agriculture, infrastructure, tourism, and fintech across Tanzania and East Africa.",
    heroCtaSubtext: "Join business leaders across Tanzania and East Africa. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Deals", color: "text-blue-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "mining", label: "Mining & Resources", color: "text-emerald-700" },
      { id: "agriculture", label: "Agriculture", color: "text-green-700" },
      { id: "infrastructure", label: "Infrastructure", color: "text-violet-700" },
      { id: "fintech", label: "Fintech & Tech", color: "text-indigo-700" },
      { id: "tourism", label: "Tourism", color: "text-rose-700" },
    ],
    marketPulse: [
      { label: "Tanzania GDP (2025)", value: "$85.4B" },
      { label: "TSE All Share Index", value: "+12.4% YTD", change: "+12.4%" },
      { label: "Gold Production", value: "52.3 tonnes" },
      { label: "FDI Inflows (2025)", value: "$1.8B" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Weekly Round-Up!",
      description:
        "Every week we bring you the deals, policy shifts, and market moves shaping East Africa's fastest-growing economy.",
      highlight: "This week: World Bank projects 6.2% GDP growth, M-Kopa raises $25M, and China commits to TAZARA...",
    },
    aboutText:
      "Tanzania Business Journal is the leading weekly publication for business professionals covering Tanzania's economy. We cover deals, regulation, mining, agriculture, infrastructure, and the leaders shaping East Africa's fastest-growing market.",
  },

  "european-private-credit": {
    id: "european-private-credit",
    name: "EUROPEAN PRIVATE CREDIT REVIEW",
    tagline: "Intelligence for European credit markets",
    heroHeadline: "The weekly briefing for European private credit professionals",
    heroDescription:
      "Get the free weekly email covering deals, fund launches, regulatory changes, and market analysis across European private credit markets.",
    heroCtaSubtext: "Join credit professionals across Europe. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Deals", color: "text-blue-700" },
      { id: "fundraising", label: "Fundraising", color: "text-emerald-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "distressed", label: "Distressed", color: "text-red-700" },
      { id: "direct-lending", label: "Direct Lending", color: "text-violet-700" },
      { id: "infrastructure", label: "Infra Debt", color: "text-indigo-700" },
      { id: "real-estate", label: "Real Estate Debt", color: "text-rose-700" },
    ],
    marketPulse: [
      { label: "European Leveraged Loan Index", value: "98.2", change: "+0.3%" },
      { label: "Average Spread (bps)", value: "475", change: "-15" },
      { label: "Q4 Deal Volume", value: "€42.8B", change: "+12% YoY" },
      { label: "Default Rate", value: "1.8%", change: "+0.2%" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Private Credit Weekly!",
      description:
        "Every week we bring you the deals, fund launches, and market intelligence shaping European credit markets.",
      highlight:
        "This week: Ares raises €4.2B for European lending, Basel IV implementation updates, Blackstone closes major direct lending deal...",
    },
    aboutText:
      "European Private Credit Review is the essential weekly publication for professionals in direct lending, distressed debt, infrastructure finance, and real estate credit across Europe.",
  },

  "american-private-credit": {
    id: "american-private-credit",
    name: "AMERICAN PRIVATE CREDIT REVIEW",
    tagline: "Intelligence for US credit markets",
    heroHeadline: "The weekly briefing for American private credit professionals",
    heroDescription:
      "Get the free weekly email covering deals, fund launches, regulatory changes, and market analysis across US private credit markets.",
    heroCtaSubtext: "Join credit professionals nationwide. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Deals", color: "text-blue-700" },
      { id: "fundraising", label: "Fundraising", color: "text-emerald-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "distressed", label: "Distressed", color: "text-red-700" },
      { id: "direct-lending", label: "Direct Lending", color: "text-violet-700" },
      { id: "middle-market", label: "Middle Market", color: "text-indigo-700" },
      { id: "sponsor-backed", label: "Sponsor-Backed", color: "text-rose-700" },
    ],
    marketPulse: [
      { label: "Morningstar LSTA Index", value: "97.8", change: "+0.4%" },
      { label: "Average Spread (bps)", value: "525", change: "-20" },
      { label: "Q4 Deal Volume", value: "$128B", change: "+18% YoY" },
      { label: "Default Rate", value: "2.1%", change: "+0.3%" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Credit Markets Weekly!",
      description:
        "Every week we bring you the deals, fund launches, and market intelligence shaping American credit markets.",
      highlight:
        "This week: Apollo closes $12B fund, SEC proposes new private fund rules, Blue Owl expands middle market lending...",
    },
    aboutText:
      "American Private Credit Review is the essential weekly publication for professionals in direct lending, middle market finance, and private credit across the United States.",
  },

  "american-insurance": {
    id: "american-insurance",
    name: "AMERICAN INSURANCE EXECUTIVE",
    tagline: "Leadership intelligence for insurance professionals",
    heroHeadline: "The weekly briefing for insurance industry leaders",
    heroDescription:
      "Get the free weekly email covering M&A, regulatory developments, InsurTech, and executive moves across the American insurance industry.",
    heroCtaSubtext: "Join insurance executives nationwide. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "M&A", color: "text-blue-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "insurtech", label: "InsurTech", color: "text-violet-700" },
      { id: "life", label: "Life & Annuities", color: "text-emerald-700" },
      { id: "pc", label: "P&C", color: "text-indigo-700" },
      { id: "reinsurance", label: "Reinsurance", color: "text-rose-700" },
      { id: "leadership", label: "Leadership", color: "text-stone-700" },
    ],
    marketPulse: [
      { label: "S&P Insurance Index", value: "892.4", change: "+2.1%" },
      { label: "Combined Ratio (Avg)", value: "98.5%", change: "-1.2%" },
      { label: "Q4 Premium Growth", value: "+8.3%", change: "YoY" },
      { label: "InsurTech Funding", value: "$2.1B", change: "Q4 2025" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Insurance Executive Weekly!",
      description:
        "Every week we bring you the M&A, regulatory shifts, and leadership moves shaping American insurance.",
      highlight:
        "This week: Chubb completes $4.8B acquisition, NAIC updates cyber guidelines, Lemonade expands to auto...",
    },
    aboutText:
      "American Insurance Executive is the essential weekly publication for C-suite leaders, board members, and senior executives across the US insurance industry.",
  },

  "african-mining": {
    id: "african-mining",
    name: "AFRICAN MINING INTELLIGENCE",
    tagline: "Intelligence for African resource markets",
    heroHeadline: "The weekly briefing for African mining professionals",
    heroDescription:
      "Get the free weekly email covering exploration, production, deals, and policy developments across Africa's mining sector.",
    heroCtaSubtext: "Join mining executives across Africa. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Deals", color: "text-blue-700" },
      { id: "gold", label: "Gold", color: "text-amber-500" },
      { id: "copper", label: "Copper", color: "text-orange-600" },
      { id: "lithium", label: "Lithium", color: "text-emerald-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "exploration", label: "Exploration", color: "text-violet-700" },
      { id: "esg", label: "ESG", color: "text-green-700" },
    ],
    marketPulse: [
      { label: "Gold Price", value: "$2,340/oz", change: "+1.2%" },
      { label: "Copper Price", value: "$4.15/lb", change: "+3.4%" },
      { label: "African Production", value: "26% global gold" },
      { label: "Q4 Deal Volume", value: "$8.2B", change: "+22% YoY" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Mining Intelligence Weekly!",
      description:
        "Every week we bring you the deals, exploration updates, and policy shifts shaping Africa's mining sector.",
      highlight:
        "This week: Barrick expands Tanzanian operations, DRC updates mining code, gold hits new highs...",
    },
    aboutText:
      "African Mining Intelligence is the essential weekly publication for mining executives, investors, and policy makers tracking resource developments across the African continent.",
  },

  "asean-fintech": {
    id: "asean-fintech",
    name: "ASEAN FINTECH WEEKLY",
    tagline: "Intelligence for Southeast Asian fintech",
    heroHeadline: "The weekly briefing for ASEAN fintech professionals",
    heroDescription:
      "Get the free weekly email covering funding rounds, product launches, regulatory changes, and market analysis across Southeast Asian fintech.",
    heroCtaSubtext: "Join fintech leaders across ASEAN. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Funding", color: "text-blue-700" },
      { id: "payments", label: "Payments", color: "text-emerald-700" },
      { id: "lending", label: "Digital Lending", color: "text-violet-700" },
      { id: "banking", label: "Digital Banking", color: "text-indigo-700" },
      { id: "regulation", label: "Regulation", color: "text-amber-700" },
      { id: "crypto", label: "Crypto & Web3", color: "text-orange-600" },
      { id: "insurtech", label: "InsurTech", color: "text-rose-700" },
    ],
    marketPulse: [
      { label: "ASEAN Fintech Funding", value: "$3.8B", change: "2025 YTD" },
      { label: "Digital Payments GMV", value: "$1.2T", change: "+28% YoY" },
      { label: "Active Unicorns", value: "42" },
      { label: "Banking License Apps", value: "18", change: "pending" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Fintech Weekly!",
      description:
        "Every week we bring you the funding rounds, product launches, and regulatory updates shaping ASEAN fintech.",
      highlight:
        "This week: Grab expands financial services, Indonesia's new digital banking rules, Sea raises $2B...",
    },
    aboutText:
      "ASEAN Fintech Weekly is the essential publication for fintech founders, investors, and executives tracking innovation across Indonesia, Singapore, Thailand, Vietnam, Malaysia, and the Philippines.",
  },

  "mena-energy": {
    id: "mena-energy",
    name: "MIDDLE EAST ENERGY MONITOR",
    tagline: "Intelligence for MENA energy markets",
    heroHeadline: "The weekly briefing for Middle East energy professionals",
    heroDescription:
      "Get the free weekly email covering oil & gas, renewables, hydrogen, and energy transition developments across the Middle East and North Africa.",
    heroCtaSubtext: "Join energy executives across MENA. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Deals", color: "text-blue-700" },
      { id: "oil-gas", label: "Oil & Gas", color: "text-stone-700" },
      { id: "solar", label: "Solar", color: "text-amber-500" },
      { id: "hydrogen", label: "Hydrogen", color: "text-emerald-700" },
      { id: "regulation", label: "Policy", color: "text-amber-700" },
      { id: "infrastructure", label: "Infrastructure", color: "text-violet-700" },
      { id: "carbon", label: "Carbon Markets", color: "text-green-700" },
    ],
    marketPulse: [
      { label: "Brent Crude", value: "$82.40/bbl", change: "-1.8%" },
      { label: "UAE Solar Capacity", value: "8.2 GW", change: "+2.1 GW YoY" },
      { label: "Green Hydrogen Projects", value: "$50B", change: "announced" },
      { label: "Regional Energy Investment", value: "$174B", change: "2025" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Energy Monitor Weekly!",
      description:
        "Every week we bring you the deals, project updates, and policy shifts shaping MENA's energy transition.",
      highlight:
        "This week: Saudi Aramco hydrogen partnership, UAE solar mega-project advances, Qatar LNG expansion...",
    },
    aboutText:
      "Middle East Energy Monitor is the essential weekly publication for energy executives, investors, and policy makers tracking the transformation of MENA's energy landscape.",
  },

  "latam-infrastructure": {
    id: "latam-infrastructure",
    name: "LATIN AMERICAN INFRASTRUCTURE REPORT",
    tagline: "Intelligence for LatAm infrastructure",
    heroHeadline: "The weekly briefing for Latin American infrastructure professionals",
    heroDescription:
      "Get the free weekly email covering project finance, PPPs, construction, and infrastructure development across Latin America.",
    heroCtaSubtext: "Join infrastructure leaders across Latin America. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Project Finance", color: "text-blue-700" },
      { id: "transport", label: "Transport", color: "text-violet-700" },
      { id: "energy", label: "Energy", color: "text-amber-500" },
      { id: "water", label: "Water & Sanitation", color: "text-cyan-600" },
      { id: "telecom", label: "Telecom", color: "text-indigo-700" },
      { id: "regulation", label: "Policy & PPPs", color: "text-amber-700" },
      { id: "construction", label: "Construction", color: "text-stone-600" },
    ],
    marketPulse: [
      { label: "Infrastructure Gap", value: "$150B", change: "annual" },
      { label: "PPP Pipeline", value: "$48B", change: "2025-2026" },
      { label: "IDB Approvals", value: "$12.8B", change: "+15% YoY" },
      { label: "Green Bonds Issued", value: "$8.4B", change: "2025 YTD" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Infrastructure Report Weekly!",
      description:
        "Every week we bring you the project updates, financings, and policy shifts shaping Latin American infrastructure.",
      highlight:
        "This week: Brazil's new rail concession, Chile green hydrogen corridor, Mexico-US border logistics...",
    },
    aboutText:
      "Latin American Infrastructure Report is the essential weekly publication for infrastructure investors, developers, and government officials across Brazil, Mexico, Colombia, Chile, Peru, and Argentina.",
  },

  "indian-startup": {
    id: "indian-startup",
    name: "INDIAN STARTUP CHRONICLE",
    tagline: "Intelligence for India's startup ecosystem",
    heroHeadline: "The weekly briefing for Indian startup professionals",
    heroDescription:
      "Get the free weekly email covering funding rounds, IPOs, exits, and ecosystem developments across India's startup landscape.",
    heroCtaSubtext: "Join startup founders and investors across India. Unsubscribe anytime.",
    categories: [
      { id: "all", label: "All", color: "text-stone-700" },
      { id: "deals", label: "Funding", color: "text-blue-700" },
      { id: "ipo", label: "IPO & Exits", color: "text-emerald-700" },
      { id: "fintech", label: "Fintech", color: "text-indigo-700" },
      { id: "ecommerce", label: "E-Commerce", color: "text-violet-700" },
      { id: "saas", label: "SaaS", color: "text-cyan-600" },
      { id: "deeptech", label: "DeepTech", color: "text-rose-700" },
      { id: "policy", label: "Policy", color: "text-amber-700" },
    ],
    marketPulse: [
      { label: "VC Funding (2025)", value: "$18.2B", change: "+24% YoY" },
      { label: "Active Unicorns", value: "118" },
      { label: "IPO Proceeds", value: "$4.8B", change: "2025 YTD" },
      { label: "New Soonicorns", value: "42", change: "this quarter" },
    ],
    accentColor: "stone-900",
    phoneContent: {
      welcomeText: "Welcome to Startup Chronicle Weekly!",
      description:
        "Every week we bring you the funding rounds, IPOs, and ecosystem updates shaping India's startup landscape.",
      highlight:
        "This week: Flipkart files for IPO, Zepto raises $500M, new SEBI startup listing rules...",
    },
    aboutText:
      "Indian Startup Chronicle is the essential weekly publication for founders, VCs, and ecosystem players tracking innovation and investment across India's booming startup sector.",
  },
}

export function getPublication(id: string): PublicationConfig | undefined {
  return publications[id]
}

export function getAllPublications(): PublicationConfig[] {
  return Object.values(publications)
}

export function getPublicationIds(): string[] {
  return Object.keys(publications)
}
