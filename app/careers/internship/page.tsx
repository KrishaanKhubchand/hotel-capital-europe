import Link from "next/link"
import { ArrowLeft, MapPin, Clock, Calendar, CheckCircle2 } from "lucide-react"

export default function InternshipPage() {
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
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Internship</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Research Intern</h1>
          <p className="text-xl text-gray-600 leading-relaxed italic">
            A front-row seat to one of Africa's most exciting economies.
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

        {/* Apply CTA - Sticky on mobile */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-medium text-gray-900">Ready to apply?</p>
              <p className="text-sm text-gray-600">Applications accepted on a rolling basis</p>
            </div>
            <a
              href="mailto:careers@tanzaniabusinessjournal.com?subject=TBJ%20Intern%20Application"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          {/* About the Role */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">About the Role</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              We're hiring an intern to lead our interview program at the Tanzania Business Journal. You'll be the
              primary point person for reaching out to business leaders, policymakers, and entrepreneurs across
              Tanzania, conducting in-depth conversations, and publishing those interviews.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              You'll own the entire pipeline – from outreach to publication – with a target cadence of 3-5 interviews
              per week. By the end of the year, you'll have built a network and body of work that most people don't get
              until much later in their careers.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              <strong className="text-gray-900">This is a role for the adventurous.</strong> You'll be diving into a
              market most people know nothing about, building relationships with decision-makers you'd never otherwise
              meet, and developing real expertise in a region that's only going to become more important. If you're the
              kind of person who gets excited about being early to something – this is it.
            </p>
          </div>

          {/* About the Company */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">About Tanzania Business Journal</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              The Tanzania Business Journal is a new, interview-driven publication focused on business and policy in
              Tanzania. We want to become the most trusted source for business intelligence in the country – and we
              believe that starts with talking to the people on the ground who are actually building things.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              <strong className="text-gray-900">Why Tanzania?</strong> Over 70 million people. GDP growth consistently
              above 5%. One of the youngest populations on Earth. This is a frontier market in the middle of
              transformation – and still largely off the radar for most business media. That's the gap we're filling.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We're part of Deal Week Media Group, a holding company that owns and operates 20+ industry-focused
              publications with distribution across 30+ countries.
            </p>
          </div>

          {/* What You'll Do */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">What You'll Do</h2>
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Week 1: Get up to speed</h3>
                <p className="text-gray-600">
                  Learn our systems and tools, meet the team, and start building your outreach list. Get your Tanzania
                  briefing and context.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Weeks 2-4: Start publishing</h3>
                <p className="text-gray-600">
                  Conduct your first interviews with support and get your first pieces live. By the end of month one,
                  you'll have real work out in the world.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Months 2-6: Build momentum</h3>
                <p className="text-gray-600">
                  Hit your rhythm – 3-5 interviews per week, published and promoted. Start recognizing names,
                  understanding sectors, and developing a feel for the Tanzanian business landscape.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Months 6-12: Own it</h3>
                <p className="text-gray-600">
                  By now, you're the expert. You know who's who, what questions to ask, and how to get people to say
                  yes. You'll have a portfolio of 50-100+ published interviews and relationships that will outlast this
                  role.
                </p>
              </div>
            </div>
            <p className="text-gray-600 mt-6">
              Throughout, you'll join daily 2-hour co-working sessions with the team and weekly check-ins to align on
              priorities.
            </p>
          </div>

          {/* Who You Are */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Who You Are</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Confident communicator</span>
                  <span className="text-gray-600">
                    {" "}
                    – You can carry a conversation and represent the Journal with professionalism. When you speak, it
                    lands.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Curious and rigorous</span>
                  <span className="text-gray-600">
                    {" "}
                    – You like learning. You'll show up to interviews prepared because you respect your guests' time –
                    and because you're genuinely interested.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">AI-native</span>
                  <span className="text-gray-600">
                    {" "}
                    – We use AI across most of our systems. You're comfortable with it and eager to experiment.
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
                    of watching something take shape. If that's you, we believe that passion goes far.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium text-gray-900">Reliable</span>
                  <span className="text-gray-600">
                    {" "}
                    – You show up, follow through, and communicate proactively. Non-negotiable.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#f5f4f2] rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-3">Nice to Have (Not Required)</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Personal connection to Africa (diaspora, lived there, family ties)</li>
                <li>• Prior writing or journalism experience (school paper, blog, research)</li>
                <li>• Experience in business, consulting, finance, or policy</li>
                <li>• Knowledge of Swahili</li>
                <li>• Previous travel to East Africa</li>
              </ul>
            </div>
          </div>

          {/* What You Get */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-4">What You Get</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              This is an unpaid internship – we're a new company and not yet in a position to offer salaries. But
              here's what you do get:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Access</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Direct conversations with founders, executives, and policymakers you wouldn't reach otherwise. The
                  kind of people who usually don't return emails from students.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Ownership</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Real responsibility from day one. You're not shadowing – you're doing the work.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Portfolio</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A year's worth of published work with your name on it. 50-100+ professional interviews that
                  demonstrate what you can do.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Network</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Relationships across Tanzanian business and policy that will outlast this role. Sources who become
                  references, mentors, and connections.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Community</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Daily co-working with a small, sharp team building something new. You're not a cog – you're a
                  founding contributor.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="font-medium text-gray-900 mb-2">Skills</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Interviewing, writing, research, AI tools, professional communication. Practical skills that transfer
                  to journalism, policy, business, and beyond.
                </p>
              </div>
            </div>
          </div>

          {/* Application Process */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">How We Hire</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Video + Assignment (60 min)</h3>
                  <p className="text-gray-600">
                    Record a 2-3 minute video introducing yourself and why this role interests you. Complete a short
                    written assignment alongside it.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Interview (30 min)</h3>
                  <p className="text-gray-600">
                    A conversation with the team about your interests, how you think, and what you're hoping to get out
                    of this.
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
                    A chance to work together and see if the fit is right – for both of us. You'll do a live task so we
                    can see how you work, not just how you talk.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl font-serif text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Do I need to know about Tanzania already?</h3>
                <p className="text-gray-600">
                  Not at all. We're looking for curiosity and communication skills. You'll learn Tanzania – that's part
                  of the value. What matters is genuine interest in emerging markets and willingness to do real work.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">How much time is this really?</h3>
                <p className="text-gray-600">
                  10-15 hours/week. Typically: 3-5 hours on interview calls, 3-5 hours on research and prep, 3-5 hours
                  on editing and admin. We're flexible around your schedule.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Why is this unpaid?</h3>
                <p className="text-gray-600">
                  We're a new company and not yet in a position to offer salaries. The value you get – access,
                  portfolio, network, skills, references – is substantial and hard to get elsewhere.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Can I do this during term time?</h3>
                <p className="text-gray-600">
                  Yes – that's expected. We're flexible around exams and busy periods. Just communicate proactively.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Will this help me get a job?</h3>
                <p className="text-gray-600">
                  Yes. You'll build expertise in a frontier market, relationships with decision-makers who can become
                  references, and a portfolio showing genuine initiative.
                </p>
              </div>
            </div>
          </div>

          {/* Apply CTA */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-serif text-white mb-4">Ready to Apply?</h2>
            <p className="text-gray-300 mb-6">
              Send your application to start the process. We review applications on a rolling basis.
            </p>
            <a
              href="mailto:careers@tanzaniabusinessjournal.com?subject=TBJ%20Intern%20Application"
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
