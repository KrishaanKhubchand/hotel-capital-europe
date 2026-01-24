"use client"

import { Suspense, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"

const roles = [
  "Founder / CEO",
  "Executive",
  "Investor",
  "Journalist",
  "Analyst",
  "Consultant",
  "Government / Policy",
  "Other",
]

const interests = [
  { id: "deals", label: "Deals & Fundraising" },
  { id: "mining", label: "Mining & Resources" },
  { id: "fintech", label: "Fintech & Banking" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "agriculture", label: "Agriculture" },
  { id: "regulation", label: "Regulation & Policy" },
  { id: "tourism", label: "Tourism" },
  { id: "energy", label: "Energy" },
]

function WelcomeContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const email = searchParams.get("email") || ""

  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const completeProfile = useMutation(api.subscribers.completeProfile)
  const skipProfile = useMutation(api.subscribers.skipProfile)
  const subscriber = useQuery(api.subscribers.getByEmail, email ? { email } : "skip")

  // If no email, show error
  if (!email) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-2xl font-bold text-stone-900 mb-4">
            Something went wrong
          </h1>
          <p className="text-stone-600 mb-6">
            We couldn't find your subscription. Please try subscribing again.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-stone-800 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    )
  }

  // If already completed profile, show confirmation
  if (subscriber?.status === "active" || isComplete) {
    return (
      <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1
            className="font-serif text-3xl font-bold text-stone-900 mb-4"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            You're all set!
          </h1>
          <p className="text-stone-600 mb-6">
            Thanks for subscribing to Tanzania Business Journal. Look out for our weekly newsletter every Friday with the latest business intelligence from Tanzania and East Africa.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-stone-800 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors"
          >
            Explore Latest Stories
          </Link>
        </div>
      </div>
    )
  }

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await completeProfile({
        email,
        name: name || undefined,
        company: company || undefined,
        role: role || undefined,
        interests: selectedInterests.length > 0 ? selectedInterests : undefined,
      })
      setIsComplete(true)
    } catch (err) {
      console.error(err)
      setIsSubmitting(false)
    }
  }

  const handleSkip = async () => {
    setIsSubmitting(true)
    try {
      await skipProfile({ email })
      setIsComplete(true)
    } catch (err) {
      console.error(err)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* Minimal Header */}
      <header className="border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/">
            <h1
              className="font-serif text-xl tracking-wide text-stone-900"
              style={{ fontFamily: "Crimson Text, serif" }}
            >
              TANZANIA BUSINESS JOURNAL
            </h1>
          </Link>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-12">
        {/* Welcome Message */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
            </svg>
          </div>
          <h1
            className="font-serif text-3xl font-bold text-stone-900 mb-2"
            style={{ fontFamily: "Crimson Text, serif" }}
          >
            Thanks for subscribing!
          </h1>
          <p className="text-stone-600">
            We've added <strong>{email}</strong> to our mailing list.
          </p>
        </div>

        {/* Profile Form */}
        <div className="bg-white rounded-lg border border-stone-200 p-6">
          <h2 className="font-semibold text-stone-900 mb-1">
            Help us personalize your experience
          </h2>
          <p className="text-sm text-stone-500 mb-6">
            Optional — takes 30 seconds
          </p>

          <form onSubmit={handleComplete} className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent"
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-stone-700 mb-1">
                Company
              </label>
              <input
                type="text"
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Where do you work?"
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent"
              />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-stone-700 mb-1">
                Role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-800 focus:border-transparent bg-white"
              >
                <option value="">Select your role</option>
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                What topics interest you?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {interests.map((interest) => (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => toggleInterest(interest.id)}
                    className={`px-3 py-2 rounded-lg border text-sm text-left transition-colors ${
                      selectedInterests.includes(interest.id)
                        ? "border-stone-800 bg-stone-800 text-white"
                        : "border-stone-300 text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    {interest.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-stone-800 text-white font-semibold rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Saving..." : "Complete Profile"}
              </button>
              <button
                type="button"
                onClick={handleSkip}
                disabled={isSubmitting}
                className="w-full px-6 py-3 text-stone-600 font-medium hover:text-stone-900 transition-colors disabled:opacity-50"
              >
                Skip for now
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-800 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-600">Loading...</p>
      </div>
    </div>
  )
}

export default function WelcomePage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <WelcomeContent />
    </Suspense>
  )
}
