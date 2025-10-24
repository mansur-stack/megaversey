"use client"

import { useState } from "react"
import AuthPage from "@/components/auth-page"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <main className="min-h-screen bg-background">
      {!isAuthenticated ? <AuthPage onLogin={handleLogin} /> : <Dashboard user={user} onLogout={handleLogout} />}
    </main>
  )
}
