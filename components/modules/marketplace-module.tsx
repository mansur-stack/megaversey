"use client"

import { ShoppingCart, Star, Zap, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function MarketplaceModule() {
  const products = [
    {
      id: 1,
      name: "Premium Kurs Paketi",
      price: "150,000",
      cashback: "15,000",
      rating: 4.9,
      category: "Kurslar",
      image: "/premium-course-package.jpg",
    },
    {
      id: 2,
      name: "Laptop Aksessuarlari",
      price: "250,000",
      cashback: "25,000",
      rating: 4.7,
      category: "Texnika",
      image: "/laptop-accessories.jpg",
    },
    {
      id: 3,
      name: "Smartfon Qo'rg'ovchisi",
      price: "80,000",
      cashback: "8,000",
      rating: 4.8,
      category: "Texnika",
      image: "/phone-protector.jpg",
    },
    {
      id: 4,
      name: "Wireless Quloqchin",
      price: "350,000",
      cashback: "35,000",
      rating: 4.9,
      category: "Audio",
      image: "/wireless-headphones.jpg",
    },
    {
      id: 5,
      name: "USB-C Kabel",
      price: "45,000",
      cashback: "4,500",
      rating: 4.6,
      category: "Aksessuarlar",
      image: "/usb-c-cable.jpg",
    },
    {
      id: 6,
      name: "Power Bank",
      price: "120,000",
      cashback: "12,000",
      rating: 4.8,
      category: "Texnika",
      image: "/power-bank.jpg",
    },
    {
      id: 7,
      name: "Mechanical Keyboard",
      price: "280,000",
      cashback: "28,000",
      rating: 4.85,
      category: "Texnika",
      image: "/mechanical-keyboard.png",
    },
    {
      id: 8,
      name: "Gaming Mouse",
      price: "180,000",
      cashback: "18,000",
      rating: 4.82,
      category: "Texnika",
      image: "/gaming-mouse.jpg",
    },
    {
      id: 9,
      name: "Monitor 4K",
      price: "1,200,000",
      cashback: "120,000",
      rating: 4.9,
      category: "Texnika",
      image: "/4k-monitor.jpg",
    },
    {
      id: 10,
      name: "Webcam HD",
      price: "250,000",
      cashback: "25,000",
      rating: 4.75,
      category: "Texnika",
      image: "/hd-webcam.jpg",
    },
    {
      id: 11,
      name: "Microphone Pro",
      price: "320,000",
      cashback: "32,000",
      rating: 4.88,
      category: "Audio",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 12,
      name: "Laptop Stand",
      price: "95,000",
      cashback: "9,500",
      rating: 4.7,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 13,
      name: "Desk Lamp LED",
      price: "140,000",
      cashback: "14,000",
      rating: 4.8,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 14,
      name: "Ergonomic Chair",
      price: "800,000",
      cashback: "80,000",
      rating: 4.92,
      category: "Mebel",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 15,
      name: "Standing Desk",
      price: "1,500,000",
      cashback: "150,000",
      rating: 4.87,
      category: "Mebel",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 16,
      name: "Portable SSD",
      price: "450,000",
      cashback: "45,000",
      rating: 4.91,
      category: "Texnika",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 17,
      name: "Graphics Tablet",
      price: "380,000",
      cashback: "38,000",
      rating: 4.84,
      category: "Texnika",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 18,
      name: "VR Headset",
      price: "2,500,000",
      cashback: "250,000",
      rating: 4.89,
      category: "Texnika",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 19,
      name: "Smart Watch",
      price: "600,000",
      cashback: "60,000",
      rating: 4.86,
      category: "Texnika",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 20,
      name: "Wireless Charger",
      price: "120,000",
      cashback: "12,000",
      rating: 4.79,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 21,
      name: "Phone Tripod",
      price: "85,000",
      cashback: "8,500",
      rating: 4.72,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 22,
      name: "Camera Backpack",
      price: "280,000",
      cashback: "28,000",
      rating: 4.83,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 23,
      name: "Portable Speaker",
      price: "220,000",
      cashback: "22,000",
      rating: 4.81,
      category: "Audio",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 24,
      name: "Noise Cancelling Earbuds",
      price: "420,000",
      cashback: "42,000",
      rating: 4.9,
      category: "Audio",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 24,
      name: "USB Hub Multi-Port",
      price: "160,000",
      cashback: "16,000",
      rating: 4.77,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 25,
      name: "HDMI Cable 4K",
      price: "75,000",
      cashback: "7,500",
      rating: 4.68,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 26,
      name: "Cooling Pad Laptop",
      price: "180,000",
      cashback: "18,000",
      rating: 4.8,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 27,
      name: "Screen Protector",
      price: "35,000",
      cashback: "3,500",
      rating: 4.65,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 28,
      name: "Phone Case Premium",
      price: "95,000",
      cashback: "9,500",
      rating: 4.76,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 29,
      name: "Desk Organizer",
      price: "120,000",
      cashback: "12,000",
      rating: 4.74,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
    {
      id: 30,
      name: "Cable Management Kit",
      price: "65,000",
      cashback: "6,500",
      rating: 4.71,
      category: "Aksessuarlar",
      image: "/placeholder.svg?height=160&width=300",
    },
  ]

  const [selectedCategory, setSelectedCategory] = useState("Barcha")
  const [searchTerm, setSearchTerm] = useState("")

  const categories = ["Barcha", "Kurslar", "Texnika", "Audio", "Aksessuarlar", "Mebel"]

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "Barcha" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">Bozor Moduli</h1>
        <p className="text-muted-foreground">Narsa sotib oling va cashback olishni boshlang</p>
      </div>

      {/* Search & Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Mahsulot qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
          />
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold">
            Qidirish
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-card border border-border rounded-2xl overflow-hidden card-hover hover:border-primary transition-all"
          >
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-40 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-2">{product.name}</h3>

              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-sm font-semibold">{product.rating}</span>
              </div>

              <div className="mb-4 p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Cashback</span>
                </div>
                <p className="text-lg font-bold gradient-text">+{product.cashback}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-foreground">{product.price}</span>
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Sotib Ol
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <ShoppingCart className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">{products.length}+</p>
          <p className="text-muted-foreground">Mahsulotlar</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">10%</p>
          <p className="text-muted-foreground">O'rtacha Cashback</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">500K+</p>
          <p className="text-muted-foreground">Xaridlar</p>
        </div>
      </div>
    </div>
  )
}
