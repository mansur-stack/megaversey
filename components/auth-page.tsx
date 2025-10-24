"use client"

import { useState } from "react"
import { Mail, Lock, User, Upload, Eye, EyeOff } from "lucide-react"

export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [profileImage, setProfileImage] = useState(null)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    confirmPassword: "",
  })

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isLogin) {
      onLogin({
        email: formData.email,
        fullName: formData.email.split("@")[0],
        profileImage,
      })
    } else {
      if (formData.password === formData.confirmPassword) {
        onLogin({
          email: formData.email,
          fullName: formData.fullName,
          profileImage,
        })
      } else {
        alert("Parollar mos kelmadi!")
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center glow-effect">
              <span className="text-2xl font-bold text-primary-foreground">M</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-2">MEGAVERSE</h1>
          <p className="text-muted-foreground text-sm">Super Ekotizim Platformasi</p>
        </div>

        {/* Auth Card */}
        <div className="bg-card border border-border rounded-2xl p-8 glow-effect">
          {/* Toggle */}
          <div className="flex gap-2 mb-8 bg-secondary rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-md font-semibold transition-all ${
                isLogin ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Kirish
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-md font-semibold transition-all ${
                !isLogin ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ro'yxat
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Profile Image Upload (Signup only) */}
            {!isLogin && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Profil Rasmi</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="profile-upload"
                  />
                  <label
                    htmlFor="profile-upload"
                    className="flex items-center justify-center w-full h-32 border-2 border-dashed border-primary rounded-lg cursor-pointer hover:bg-secondary transition-colors"
                  >
                    {profileImage ? (
                      <img
                        src={profileImage || "/placeholder.svg"}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="w-6 h-6 text-primary mb-2" />
                        <span className="text-sm text-muted-foreground">Rasm yuklang</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            )}

            {/* Full Name (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">To'liq Ism</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <input
                    type="text"
                    placeholder="Ismingizni kiriting"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-primary" />
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Parol</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-primary" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-10 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">Parolni Tasdiqlang</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pl-10 pr-10 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all mt-6 glow-effect"
            >
              {isLogin ? "Kirish" : "Ro'yxatdan O'tish"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-muted-foreground text-sm mt-6">
            {isLogin ? "Akkauntingiz yo'qmi? " : "Allaqachon akkauntingiz bor? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-accent font-semibold transition-colors"
            >
              {isLogin ? "Ro'yxatdan o'tish" : "Kirish"}
            </button>
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { icon: "📚", label: "O'qish" },
            { icon: "💼", label: "Ishlash" },
            { icon: "💰", label: "Pul" },
          ].map((feature, i) => (
            <div
              key={i}
              className="text-center p-3 bg-card border border-border rounded-lg hover:border-primary transition-colors"
            >
              <div className="text-2xl mb-1">{feature.icon}</div>
              <p className="text-xs text-muted-foreground">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
