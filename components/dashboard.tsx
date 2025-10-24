"use client"

import { useState } from "react"
import { LogOut, Menu, X } from "lucide-react"
import Navigation from "./navigation"
import EducationModule from "./modules/education-module"
import WorkModule from "./modules/work-module"
import FinanceModule from "./modules/finance-module"
import GamingModule from "./modules/gaming-module"
import MarketplaceModule from "./modules/marketplace-module"

export default function Dashboard({ user, onLogout }) {
  const [activeModule, setActiveModule] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const modules = {
    home: <Navigation onSelectModule={setActiveModule} />,
    education: <EducationModule />,
    work: <WorkModule />,
    finance: <FinanceModule />,
    gaming: <GamingModule />,
    marketplace: <MarketplaceModule />,
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } bg-card border-r border-border transition-all duration-300 overflow-hidden`}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">M</span>
            </div>
            <div>
              <h2 className="font-bold text-foreground">MEGAVERSE</h2>
              <p className="text-xs text-muted-foreground">Ekotizim</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {[
            { id: "home", label: "Bosh Sahifa", icon: "🏠" },
            { id: "education", label: "O'qish", icon: "📚" },
            { id: "work", label: "Ish", icon: "💼" },
            { id: "finance", label: "Moliya", icon: "💰" },
            { id: "gaming", label: "O'yin", icon: "🎮" },
            { id: "marketplace", label: "Bozor", icon: "🛍️" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeModule === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-card">
          <div className="flex items-center gap-3 mb-4 p-3 bg-secondary rounded-lg">
            {user?.profileImage ? (
              <img
                src={user.profileImage || "/placeholder.svg"}
                alt={user.fullName}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                {user?.fullName?.[0] || "U"}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Chiqish</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold gradient-text">MEGAVERSE</h1>
          </div>
          <div className="w-10" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">{modules[activeModule]}</div>
      </div>
    </div>
  )
}
