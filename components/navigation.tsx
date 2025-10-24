"use client"

export default function Navigation({ onSelectModule }) {
  const features = [
    {
      id: "education",
      title: "O'qish",
      description: "Online kurslar va ustozlardan saboq olish",
      icon: "📚",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "work",
      title: "Ish",
      description: "Freelance va masofadan ish topish",
      icon: "💼",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "finance",
      title: "Moliya",
      description: "Fiat, kripto va token bilan ishlash",
      icon: "💰",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "gaming",
      title: "O'yin",
      description: "O'yin o'ynash va hordiq chiqarish",
      icon: "🎮",
      color: "from-orange-500 to-red-500",
    },
    {
      id: "marketplace",
      title: "Bozor",
      description: "Narsa sotib olish va cashback olish",
      icon: "🛍️",
      color: "from-indigo-500 to-purple-500",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold gradient-text mb-4">MEGAVERSE'ga Xush Kelibsiz</h1>
        <p className="text-xl text-muted-foreground mb-2">Super Ekotizim Platformasi</p>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Bir joyda o'qish, ishlash, pul topish, o'yin o'ynash va investitsiya qilish imkoniyati
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {features.map((feature) => (
          <button key={feature.id} onClick={() => onSelectModule(feature.id)} className="group card-hover">
            <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary transition-all">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
              <div className="flex items-center text-primary font-semibold text-sm">
                Kirish
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Stats Section */}
      <div className="bg-card border border-border rounded-2xl p-8 glow-effect">
        <h2 className="text-2xl font-bold mb-6">Megaverse Statistikasi</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Foydalanuvchilar", value: "1M+" },
            { label: "Kurslar", value: "5K+" },
            { label: "Ish Imkoniyatlari", value: "10K+" },
            { label: "Investitsiya", value: "$100M+" },
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 bg-secondary rounded-lg">
              <p className="text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
