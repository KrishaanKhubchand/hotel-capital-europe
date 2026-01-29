import Link from "next/link"
import { ArrowLeft, MapPin, Clock, Calendar, CheckCircle2, Award, Sparkles } from "lucide-react"

export default function FellowshipPage() {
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

      <section className="max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Careers
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-gray-900 text-white text-sm font-medium rounded-full flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              Fellowship Program
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Tanzania Business Journal Fellow</h1>
          <p className="text-xl text-gray-600 leading-relaxed italic">
            A structured program to develop the next generation of Africa-focused business journalists.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Remote
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              10-15 hours/week
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              6-12 months
            </span>
          </div>
        </div>

        {/* Apply CTA */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-medium text-gray-900">Ready to apply?</p>
              <p className="text-sm text-gray-600">Applications accepted on a rolling basis</p>
            </div>
            <a
              href="mailto:careers@tanzaniabusinessjournal.com?subject=TBJ%20Fellowship%20Application"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          {/* About the Fellowship */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">About the Fellowship</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              The Tanzania Business Journal Fellowship is a selective, structured program for ambitious individuals who
              want to develop deep expertise in African business journalism. As a Fellow, you'll lead our interview
              program – conducting in-depth conversations with Tanzania's most influential business leaders,
              policymakers, and entrepreneurs.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              You'll own the entire pipeline – from outreach to publication – with a target cadence of 3-5 interviews
              per week. By the end of your fellowship, you'll have built a network and body of work that most people
              don't get until much later in their careers.
            </p>
            <div className="bg-[#f5f4f2] rounded-lg p-6 my-8">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">This is a role for the adventurous.</p>
                  <p className="text-gray-600">
                    You'll be diving into a market most people know nothing about, building relationships with
                    decision-makers you'd never otherwise meet, and developing real expertise in a region that's only
                    going to become more important.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Tanzania */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Why Tanzania?</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <p className="text-3xl font-serif text-gray-900 mb-1">70M+</p>
                <p className="text-sm text-gray-600">Population</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                <p className="text-3xl font-serif text-gray-900 mb-1">5%+</p>
                <p className="text-sm text-gray-600">Annual GDP Growth</p>
              </div>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Tanzania is a frontier market in the middle of transformation – and still largely off the radar for most
              business media. Significant natural resources (gold, natural gas, agriculture), political stability
              relative to the region, and one of the youngest populations on Earth.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Tanzania Business Journal is part of Deal Week Media Group, a holding company that owns and operates 20+
              industry-focused publications with distribution across 30+ countries.
            </p>
          </div>

          {/* Fellowship Journey */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">The Fellowship Journey</h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200"></div>
              <div className="space-y-8">
                <div className="relative pl-12">
                  <div className="absolute left-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-2">Onboarding Phase (Week 1)</h3>
                    <p className="text-gray-600">
                      Comprehensive Tanzania briefing, systems training, team introductions, and building your first
                      outreach list. You'll understand the landscape before your first call.
                    </p>
                  </div>
                </div>
                <div className="relative pl-12">
                  <div className="absolute left-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-2">Foundation Phase (Weeks 2-4)</h3>
                    <p className="text-gray-600">
                      Conduct your first interviews with mentorship support. Get your first pieces published. Build
                      confidence with real conversations and real output.
                    </p>
                  </div>
                </div>
                <div className="relative pl-12">
                  <div className="absolute left-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-2">Development Phase (Months 2-6)</h3>
                    <p className="text-gray-600">
                      Hit your rhythm – 3-5 interviews per week, published and promoted. Develop sector expertise,
                      recognize key players, and build relationships that become ongoing sources.
                    </p>
                  </div>
                </div>
                <div className="relative pl-12">
                  <div className="absolute left-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    4
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-2">Mastery Phase (Months 6-12)</h3>
                    <p className="text-gray-600">
                      You're the expert on Tanzanian business. You know who's who, what questions to ask, and how to
                      get people to say yes. 50-100+ published interviews and a network that will outlast this role.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-600 mt-8">
              Throughout, you'll join daily 2-hour co-working sessions with the team, weekly 1:1 check-ins, and
              periodic skill-building workshops.
            </p>
          </div>

          {/* Who We're Looking For */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Who We're Looking For</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Confident communicator</span>
                  <span className="text-gray-600">
                    {" "}
                    – You can carry a conversation with a CEO or policymaker and represent the Journal with
                    professionalism. When you speak, it lands.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Intellectually curious</span>
                  <span className="text-gray-600">
                    {" "}
                    – You show up to interviews prepared because you respect your guests' time – and because you're
                    genuinely interested in understanding how things work.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">AI-native</span>
                  <span className="text-gray-600">
                    {" "}
                    – We use AI across most of our systems – research, drafting, editing, admin. You're comfortable
                    experimenting with these tools.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Drawn to emerging markets</span>
                  <span className="text-gray-600">
                    {" "}
                    – Some people are captivated by developing economies – the complexity, the opportunity, the sense
                    of watching something take shape. We're looking for that spark.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Reliable and self-directed</span>
                  <span className="text-gray-600">
                    {" "}
                    – You show up, follow through, and communicate proactively. You don't need to be managed closely.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#f5f4f2] rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-3">Bonus Points (Not Required)</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Personal connection to Africa (diaspora, lived there, family ties)</li>
                <li>• Prior writing, journalism, or research experience</li>
                <li>• Background in business, consulting, finance, or policy</li>
                <li>• Knowledge of Swahili</li>
                <li>• Previous travel to East Africa</li>
              </ul>
            </div>
          </div>

          {/* What Fellows Receive */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">What Fellows Receive</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              This is an unpaid fellowship – we're a new company and not yet in a position to offer stipends. But
              here's what you do get:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Fellowship Certificate
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Upon completion, receive a formal certificate recognizing your contributions and expertise developed
                  during the program.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Unparalleled Access</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Direct conversations with founders, executives, and policymakers you wouldn't reach otherwise. The
                  kind of people who usually don't return emails.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Published Portfolio</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  50-100+ professional interviews with your byline. Tangible evidence of your capabilities that you can
                  point to for years.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Professional Network</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Relationships across Tanzanian business and policy. Sources who become references, mentors, and
                  future colleagues.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Mentorship & Development</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Weekly 1:1 check-ins, daily co-working sessions, and structured feedback on your interview and
                  writing skills.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Career Support</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Strong recommendations for future opportunities. We invest in helping our Fellows land their next
                  roles.
                </p>
              </div>
            </div>
          </div>

          {/* Selection Process */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Selection Process</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Application Review</h3>
                  <p className="text-gray-600">
                    Submit a 2-3 minute video introducing yourself and explaining why this fellowship interests you,
                    plus a short written assignment. Takes about 60 minutes total.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Fellowship Interview (30 min)</h3>
                  <p className="text-gray-600">
                    A conversation with the team about your interests, how you think, and what you're hoping to get out
                    of the fellowship.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Working Session (60 min)</h3>
                  <p className="text-gray-600">
                    A chance to work together on a real task – research, interview prep, or content review. We want to
                    see how you think, not just how you talk.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 mt-6 text-sm">
              Full process: 2-3 weeks from application to offer. We respond to all applications within 1 week.
            </p>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Do I need prior knowledge of Tanzania?</h3>
                <p className="text-gray-600">
                  Not at all. We're looking for curiosity, communication skills, and genuine interest in emerging
                  markets. You'll develop Tanzania expertise during the fellowship – that's part of the value.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">What's the actual time commitment?</h3>
                <p className="text-gray-600">
                  10-15 hours/week. Typically: 3-5 hours on interview calls, 3-5 hours on research and prep, 3-5 hours
                  on editing and admin. We're flexible around your schedule.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">How is this different from an internship?</h3>
                <p className="text-gray-600">
                  The fellowship has more structure: a defined journey with phases, regular 1:1 mentorship, a
                  certificate upon completion, and explicit focus on your professional development alongside the work.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Can I do this alongside university or a job?</h3>
                <p className="text-gray-600">
                  Yes – most Fellows balance this with other commitments. We're flexible around exams and busy periods.
                  Just communicate proactively.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">How selective is the fellowship?</h3>
                <p className="text-gray-600">
                  We're selective but not looking for perfection. We value curiosity, reliability, and communication
                  skills over prestige or prior experience. If you're genuinely interested in Tanzania and willing to
                  do real work, apply.
                </p>
              </div>
            </div>
          </div>

          {/* Apply CTA */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-serif text-white mb-4">Apply for the Fellowship</h2>
            <p className="text-gray-300 mb-6">
              Join the next cohort of TBJ Fellows. Applications are reviewed on a rolling basis.
            </p>
            <a
              href="mailto:careers@tanzaniabusinessjournal.com?subject=TBJ%20Fellowship%20Application"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Apply Now
            </a>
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
