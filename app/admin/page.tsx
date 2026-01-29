import { Users, Send, TrendingUp, CheckSquare } from "lucide-react"
import Link from "next/link"

const stats = [
  { name: "Total Contacts", value: "127", icon: Users, href: "/admin/contacts" },
  { name: "Active Tasks", value: "6", icon: CheckSquare, href: "/admin/tasks" },
  { name: "Active Outreach", value: "23", icon: Send, href: "/admin/outreach" },
  { name: "This Month", value: "+18", icon: TrendingUp, href: "/admin/contacts" },
]

export default function AdminDashboard() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Welcome back. Here's what's happening with your CRM.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="bg-white rounded-lg border border-zinc-200 p-5 hover:border-zinc-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">{stat.name}</p>
                <p className="text-2xl font-semibold text-zinc-900 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-zinc-600" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-zinc-200 p-6">
        <h2 className="text-sm font-medium text-zinc-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/contacts"
            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white text-sm rounded-md hover:bg-zinc-800 transition-colors"
          >
            <Users className="w-4 h-4" />
            View Contacts
          </Link>
          <Link
            href="/admin/outreach"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 text-zinc-700 text-sm rounded-md hover:bg-zinc-50 transition-colors"
          >
            <Send className="w-4 h-4" />
            Guest Outreach
          </Link>
        </div>
      </div>
    </div>
  )
}
