"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Mic, Square, Play, Pause, Upload, FileText, MessageSquare, Lightbulb } from "lucide-react"
import { useState, useRef, useEffect } from "react"

export default function ContributePage() {
  const [contributionType, setContributionType] = useState("interview")
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const prompts = [
    {
      title: "Your Most Successful Distressed Investment",
      description:
        "What was the bankruptcy situation? How did you position for recovery? What made the restructuring successful?",
      category: "Investment Insights",
    },
    {
      title: "Navigating Complex Chapter 11 Proceedings",
      description:
        "Share a story about managing creditor negotiations, DIP financing, or contested plan confirmations.",
      category: "Bankruptcy Strategy",
    },
    {
      title: "The Future of Distressed Opportunities",
      description: "What sectors show the most distress? What structural changes are creating new opportunities?",
      category: "Market Trends",
    },
    {
      title: "Lessons from a Restructuring Gone Wrong",
      description: "What went wrong in the bankruptcy? What would you do differently? How did it change your approach?",
      category: "Learning",
    },
  ]

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" })
        setAudioBlob(blob)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setIsPaused(false)

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } catch (err) {
      console.error("Error accessing microphone:", err)
      alert("Unable to access microphone. Please check your permissions.")
    }
  }

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume()
        timerRef.current = setInterval(() => {
          setRecordingTime((prev) => prev + 1)
        }, 1000)
      } else {
        mediaRecorderRef.current.pause()
        if (timerRef.current) clearInterval(timerRef.current)
      }
      setIsPaused(!isPaused)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setIsPaused(false)
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const resetRecording = () => {
    setAudioBlob(null)
    setRecordingTime(0)
  }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <header className="bg-[#faf9f7] border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-serif text-gray-900 hover:text-gray-600 transition-colors">
              Distressed Investors Journal
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/resources" className="text-gray-600 hover:text-gray-900 transition-colors">
                Resources
              </Link>
              <Link href="/timeline" className="text-gray-600 hover:text-gray-900 transition-colors">
                Timeline
              </Link>
              <Link href="/contribute" className="text-gray-900 font-medium">
                Contribute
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
          <h1 className="text-4xl font-serif text-gray-900 mb-4">Contribute Your Insights</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Share your expertise with the distressed investing community. Record a voice interview, respond to thematic
            prompts, or submit written insights on bankruptcy, restructuring, and credit analysis.
          </p>
        </div>

        {/* Contribution Type Selection */}
        <div className="mb-12">
          <Label className="text-base font-medium text-gray-900 mb-4 block">Choose Your Contribution Type</Label>
          <RadioGroup
            value={contributionType}
            onValueChange={setContributionType}
            className="grid md:grid-cols-3 gap-4"
          >
            <div>
              <RadioGroupItem value="interview" id="interview" className="peer sr-only" />
              <Label
                htmlFor="interview"
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-400 peer-data-[state=checked]:border-gray-900 peer-data-[state=checked]:bg-gray-50 transition-all"
              >
                <Mic className="w-8 h-8 mb-3 text-gray-700" />
                <span className="font-medium text-gray-900">Voice Interview</span>
                <span className="text-sm text-gray-600 text-center mt-1">Record audio responses</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem value="written" id="written" className="peer sr-only" />
              <Label
                htmlFor="written"
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-400 peer-data-[state=checked]:border-gray-900 peer-data-[state=checked]:bg-gray-50 transition-all"
              >
                <FileText className="w-8 h-8 mb-3 text-gray-700" />
                <span className="font-medium text-gray-900">Written Response</span>
                <span className="text-sm text-gray-600 text-center mt-1">Type your insights</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem value="article" id="article" className="peer sr-only" />
              <Label
                htmlFor="article"
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-400 peer-data-[state=checked]:border-gray-900 peer-data-[state=checked]:bg-gray-50 transition-all"
              >
                <Lightbulb className="w-8 h-8 mb-3 text-gray-700" />
                <span className="font-medium text-gray-900">Article Pitch</span>
                <span className="text-sm text-gray-600 text-center mt-1">Propose a topic</span>
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Thematic Prompts */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif text-gray-900 mb-6">Featured Prompts</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Choose a prompt below to guide your contribution, or share your own insights on any distressed investing,
            bankruptcy, or restructuring topic.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {prompts.map((prompt, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <Badge variant="outline" className="text-xs font-medium text-gray-600 border-gray-300 mb-3">
                  {prompt.category}
                </Badge>
                <h3 className="text-lg font-serif text-gray-900 mb-2">{prompt.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{prompt.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Recording Interface */}
        {contributionType === "interview" && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
            <h3 className="text-xl font-serif text-gray-900 mb-6">Record Your Interview</h3>

            <div className="flex flex-col items-center justify-center py-12 space-y-6">
              {!isRecording && !audioBlob && (
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Mic className="w-12 h-12 text-gray-600" />
                  </div>
                  <p className="text-gray-600 mb-6">Click the button below to start recording</p>
                  <Button onClick={startRecording} className="bg-gray-900 hover:bg-gray-800 text-white px-8">
                    <Mic className="w-4 h-4 mr-2" />
                    Start Recording
                  </Button>
                </div>
              )}

              {isRecording && (
                <div className="text-center">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
                    <Mic className="w-12 h-12 text-red-600" />
                  </div>
                  <div className="text-3xl font-mono text-gray-900 mb-6">{formatTime(recordingTime)}</div>
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={pauseRecording}
                      variant="outline"
                      className="border-gray-300 hover:bg-gray-50 bg-transparent"
                    >
                      {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                      {isPaused ? "Resume" : "Pause"}
                    </Button>
                    <Button onClick={stopRecording} className="bg-gray-900 hover:bg-gray-800 text-white">
                      <Square className="w-4 h-4 mr-2" />
                      Stop Recording
                    </Button>
                  </div>
                </div>
              )}

              {audioBlob && !isRecording && (
                <div className="text-center w-full">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Mic className="w-12 h-12 text-green-600" />
                  </div>
                  <p className="text-gray-900 font-medium mb-2">Recording Complete</p>
                  <p className="text-gray-600 mb-6">Duration: {formatTime(recordingTime)}</p>
                  <audio controls className="w-full max-w-md mx-auto mb-6">
                    <source src={URL.createObjectURL(audioBlob)} type="audio/webm" />
                  </audio>
                  <div className="flex items-center gap-4 justify-center">
                    <Button
                      onClick={resetRecording}
                      variant="outline"
                      className="border-gray-300 hover:bg-gray-50 bg-transparent"
                    >
                      Record Again
                    </Button>
                    <Button className="bg-gray-900 hover:bg-gray-800 text-white">
                      <Upload className="w-4 h-4 mr-2" />
                      Submit Recording
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Written Response Interface */}
        {contributionType === "written" && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
            <h3 className="text-xl font-serif text-gray-900 mb-6">Write Your Response</h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="prompt-select" className="text-sm font-medium text-gray-900 mb-2 block">
                  Select a Prompt (Optional)
                </Label>
                <select
                  id="prompt-select"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option value="">Choose a prompt or write freely...</option>
                  {prompts.map((prompt, index) => (
                    <option key={index} value={prompt.title}>
                      {prompt.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="response" className="text-sm font-medium text-gray-900 mb-2 block">
                  Your Response
                </Label>
                <Textarea
                  id="response"
                  placeholder="Share your insights, experiences, and perspectives on distressed investing, bankruptcy proceedings, and restructuring strategies..."
                  className="min-h-[300px] resize-none"
                />
              </div>
              <Button className="bg-gray-900 hover:bg-gray-800 text-white w-full md:w-auto">
                <MessageSquare className="w-4 h-4 mr-2" />
                Submit Response
              </Button>
            </div>
          </div>
        )}

        {/* Article Pitch Interface */}
        {contributionType === "article" && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
            <h3 className="text-xl font-serif text-gray-900 mb-6">Pitch Your Article</h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="article-title" className="text-sm font-medium text-gray-900 mb-2 block">
                  Article Title
                </Label>
                <Input
                  id="article-title"
                  placeholder="The Future of Commercial Real Estate Distress"
                  className="w-full"
                />
              </div>
              <div>
                <Label htmlFor="article-summary" className="text-sm font-medium text-gray-900 mb-2 block">
                  Summary
                </Label>
                <Textarea
                  id="article-summary"
                  placeholder="Provide a brief overview of your proposed article (2-3 paragraphs)"
                  className="min-h-[150px] resize-none"
                />
              </div>
              <div>
                <Label htmlFor="article-outline" className="text-sm font-medium text-gray-900 mb-2 block">
                  Key Points / Outline
                </Label>
                <Textarea
                  id="article-outline"
                  placeholder="List the main points or sections you plan to cover..."
                  className="min-h-[150px] resize-none"
                />
              </div>
              <Button className="bg-gray-900 hover:bg-gray-800 text-white w-full md:w-auto">
                <Lightbulb className="w-4 h-4 mr-2" />
                Submit Pitch
              </Button>
            </div>
          </div>
        )}

        {/* Contributor Information */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h3 className="text-xl font-serif text-gray-900 mb-6">Your Information</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-gray-900 mb-2 block">
                Full Name
              </Label>
              <Input id="name" placeholder="John Smith" />
            </div>
            <div>
              <Label htmlFor="title" className="text-sm font-medium text-gray-900 mb-2 block">
                Title
              </Label>
              <Input id="title" placeholder="Partner, Distressed Credit Fund" />
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-900 mb-2 block">
                Email
              </Label>
              <Input id="email" type="email" placeholder="john@example.com" />
            </div>
            <div>
              <Label htmlFor="linkedin" className="text-sm font-medium text-gray-900 mb-2 block">
                LinkedIn (Optional)
              </Label>
              <Input id="linkedin" placeholder="linkedin.com/in/johnsmith" />
            </div>
          </div>
          <div className="mt-6">
            <Label htmlFor="bio" className="text-sm font-medium text-gray-900 mb-2 block">
              Brief Bio
            </Label>
            <Textarea
              id="bio"
              placeholder="Tell us about your background and expertise in distressed investing, bankruptcy proceedings, or restructuring..."
              className="min-h-[100px] resize-none"
            />
          </div>
        </div>

        {/* Guidelines */}
        <div className="mt-12 bg-[#f5f4f2] rounded-lg p-8">
          <h3 className="text-xl font-serif text-gray-900 mb-4">Contribution Guidelines</h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>All contributions are reviewed by our editorial team before publication</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Voice recordings should be 5-15 minutes in length</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Written responses should be 500-2000 words</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Focus on actionable insights and real-world experiences</span>
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>We'll contact you within 5-7 business days about your submission</span>
            </li>
          </ul>
        </div>
      </section>

      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">© 2025 Distressed Investors Journal</p>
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
