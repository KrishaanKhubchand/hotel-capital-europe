import Link from "next/link"
import { ArrowRight, MapPin, Clock, Users } from "lucide-react"

const openPositions = [
  {
    title: "Tanzania Business Journal Fellow",
    type: "Fellowship Program",
    location: "Remote",
    commitment: "10-15 hours/week",
    duration: "6-12 months",
    description:
      "Lead our interview program as a TBJ Fellow. Conduct in-depth conversations with Tanzania's business leaders and build a portfolio of 50-100+ published interviews.",
    href: "/careers/fellowship",
    featured: true,
  },
  {
    title: "Research Intern",
    type: "Internship",
    location: "Remote",
    commitment: "10-15 hours/week",
    duration: "6-12 months",
    description:
      "Join our team as an intern leading outreach to business leaders, policymakers, and entrepreneurs across Tanzania. Own the full pipeline from outreach to publication.",
    href: "/careers/internship",
    featured: false,
  },
]

export default function CareersPage() {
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
              <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
              <Link href="/careers" className="text-sm text-gray-900 font-medium transition-colors">
                Careers
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Join Tanzania Business Journal</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Help us build the most trusted source for business intelligence in Tanzania. We're looking for curious,
            ambitious people who want a front-row seat to one of Africa's most exciting economies.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-serif text-gray-900 mb-4">Why Work With Us</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Tanzania Business Journal is a new, interview-driven publication focused on business and policy in
              Tanzania. We're part of Deal Week Media Group, a holding company that owns and operates 20+ industry-focused
              publications with distribution across 30+ countries.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              <strong className="text-gray-900">Why Tanzania?</strong> Over 70 million people. GDP growth consistently
              above 5%. One of the youngest populations on Earth. This is a frontier market in the middle of
              transformation – and still largely off the radar for most business media. That's the gap we're filling.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-serif text-gray-900 mb-8">Open Positions</h2>
          <div className="space-y-6">
            {openPositions.map((position) => (
              <Link
                key={position.href}
                href={position.href}
                className="block bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-400 hover:shadow-sm transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-serif text-gray-900 group-hover:text-gray-700 transition-colors">
                        {position.title}
                      </h3>
                      {position.featured && (
                        <span className="px-2 py-0.5 bg-gray-900 text-white text-xs font-medium rounded">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {position.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {position.commitment}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{position.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-900 group-hover:translate-x-1 transition-all flex-shrink-0 ml-4 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[#f5f4f2] rounded-lg p-8">
          <h2 className="text-2xl font-serif text-gray-900 mb-4">What You'll Get</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Access</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Direct conversations with founders, executives, and policymakers you wouldn't reach otherwise.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Ownership</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Real responsibility from day one. You're not shadowing – you're doing the work.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Portfolio</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                50-100+ published interviews with your name on them. Work you can point to.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Daily co-working with a small, sharp team building something new.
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
              <Link href="/careers" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Careers
              </Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
