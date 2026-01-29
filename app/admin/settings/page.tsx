import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Manage your CRM preferences
        </p>
      </div>

      {/* Settings sections */}
      <div className="space-y-6 max-w-2xl">
        {/* Session */}
        <div className="bg-white rounded-lg border border-zinc-200 p-6">
          <h2 className="text-sm font-medium text-zinc-900 mb-4">Session</h2>
          <p className="text-sm text-zinc-500 mb-4">
            You're currently logged in to the admin panel. Click below to log out.
          </p>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => {
              if (typeof window !== "undefined") {
                sessionStorage.removeItem("admin_auth")
                window.location.href = "/admin"
              }
            }}
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg border border-zinc-200 p-6">
          <h2 className="text-sm font-medium text-zinc-900 mb-4">About</h2>
          <div className="text-sm text-zinc-500 space-y-2">
            <p><strong>Version:</strong> 0.1.0 (Prototype)</p>
            <p><strong>Database:</strong> Mock data (Convex coming soon)</p>
            <p><strong>Built with:</strong> Next.js, Tailwind, shadcn/ui</p>
          </div>
        </div>
      </div>
    </div>
  )
}
