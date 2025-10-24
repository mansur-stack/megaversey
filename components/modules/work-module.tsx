"use client"

import { MapPin, DollarSign, Briefcase, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function WorkModule() {
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "TechStart",
      location: "Tashkent",
      salary: "$1,500 - $2,500",
      type: "Freelance",
      description: "React va Next.js bilan loyiha yaratish",
      applications: 45,
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Creative Agency",
      location: "Remote",
      salary: "$1,200 - $2,000",
      type: "Part-time",
      description: "Mobil va web dizayn",
      applications: 32,
    },
    {
      id: 3,
      title: "Content Writer",
      company: "Digital Media",
      location: "Remote",
      salary: "$800 - $1,500",
      type: "Freelance",
      description: "Blog va marketing kontenti yozish",
      applications: 28,
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "Analytics Pro",
      location: "Tashkent",
      salary: "$1,800 - $3,000",
      type: "Full-time",
      description: "Ma'lumotlarni tahlil qilish va hisobotlar",
      applications: 56,
    },
    {
      id: 5,
      title: "Backend Developer",
      company: "CloudTech Solutions",
      location: "Remote",
      salary: "$2,000 - $3,500",
      type: "Full-time",
      description: "Node.js va Python bilan backend yaratish",
      applications: 67,
    },
    {
      id: 6,
      title: "Mobile App Developer",
      company: "AppWorks",
      location: "Tashkent",
      salary: "$1,600 - $2,800",
      type: "Full-time",
      description: "iOS va Android uchun mobil ilovalar",
      applications: 41,
    },
    {
      id: 7,
      title: "SEO Specialist",
      company: "Digital Growth",
      location: "Remote",
      salary: "$1,000 - $1,800",
      type: "Part-time",
      description: "Veb-saytlarni qidiruv tizimida optimallashtirish",
      applications: 23,
    },
    {
      id: 8,
      title: "Graphic Designer",
      company: "Design Studio",
      location: "Tashkent",
      salary: "$900 - $1,600",
      type: "Freelance",
      description: "Grafik dizayn va brending",
      applications: 35,
    },
    {
      id: 9,
      title: "DevOps Engineer",
      company: "Infrastructure Pro",
      location: "Remote",
      salary: "$2,200 - $3,800",
      type: "Full-time",
      description: "Cloud infra va CI/CD pipeline",
      applications: 52,
    },
    {
      id: 10,
      title: "QA Engineer",
      company: "Quality Assurance Co",
      location: "Tashkent",
      salary: "$1,200 - $2,000",
      type: "Full-time",
      description: "Dasturiy ta'minot sinovlari",
      applications: 38,
    },
    {
      id: 11,
      title: "Product Manager",
      company: "Tech Innovations",
      location: "Remote",
      salary: "$2,500 - $4,000",
      type: "Full-time",
      description: "Mahsulot strategiyasi va rivojlanishi",
      applications: 71,
    },
    {
      id: 12,
      title: "Social Media Manager",
      company: "Brand Agency",
      location: "Remote",
      salary: "$800 - $1,400",
      type: "Part-time",
      description: "Ijtimoiy tarmoqlar boshqaruvi",
      applications: 19,
    },
    {
      id: 13,
      title: "Blockchain Developer",
      company: "Crypto Ventures",
      location: "Remote",
      salary: "$2,800 - $4,500",
      type: "Full-time",
      description: "Smart contracts va blockchain",
      applications: 48,
    },
    {
      id: 14,
      title: "Video Editor",
      company: "Media Productions",
      location: "Remote",
      salary: "$700 - $1,300",
      type: "Freelance",
      description: "Video montaj va effektlar",
      applications: 26,
    },
    {
      id: 15,
      title: "AI/ML Engineer",
      company: "AI Research Lab",
      location: "Tashkent",
      salary: "$2,500 - $4,200",
      type: "Full-time",
      description: "Sun'iy intellekt va mashinali o'qitish",
      applications: 63,
    },
    {
      id: 16,
      title: "Technical Writer",
      company: "Documentation Hub",
      location: "Remote",
      salary: "$900 - $1,600",
      type: "Freelance",
      description: "Texnik hujjatlar yozish",
      applications: 22,
    },
    {
      id: 17,
      title: "Cybersecurity Analyst",
      company: "Security First",
      location: "Tashkent",
      salary: "$2,000 - $3,500",
      type: "Full-time",
      description: "Xavfsizlik tahlili va himoya",
      applications: 44,
    },
    {
      id: 18,
      title: "E-commerce Manager",
      company: "Online Store Pro",
      location: "Remote",
      salary: "$1,100 - $2,000",
      type: "Full-time",
      description: "E-commerce platformalarni boshqarish",
      applications: 31,
    },
    {
      id: 19,
      title: "Copywriter",
      company: "Marketing Agency",
      location: "Remote",
      salary: "$850 - $1,500",
      type: "Freelance",
      description: "Reklama va marketing matnlari",
      applications: 27,
    },
    {
      id: 20,
      title: "System Administrator",
      company: "IT Services",
      location: "Tashkent",
      salary: "$1,400 - $2,300",
      type: "Full-time",
      description: "Tizim va tarmoq boshqaruvi",
      applications: 39,
    },
  ]

  const [selectedType, setSelectedType] = useState("Barcha")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredJobs = jobs.filter((job) => {
    const matchesType = selectedType === "Barcha" || job.type === selectedType
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">Ish Moduli</h1>
        <p className="text-muted-foreground">Eng yaxshi ish imkoniyatlarini toping</p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Ish yoki kompaniya qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
          />
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold">
            Qidirish
          </button>
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 flex-wrap">
          {["Barcha", "Freelance", "Part-time", "Full-time"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedType === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-1">{job.title}</h3>
                <p className="text-muted-foreground">{job.company}</p>
              </div>
              <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-semibold whitespace-nowrap ml-4">
                {job.type}
              </span>
            </div>

            <p className="text-foreground mb-4">{job.description}</p>

            <div className="flex flex-wrap items-center gap-6 mb-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="w-4 h-4 text-primary" />
                <span className="font-semibold text-foreground">{job.salary}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="w-4 h-4 text-primary" />
                <span>{job.applications} ariza</span>
              </div>
            </div>

            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold">
              Ariza Yuborish
            </button>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <Briefcase className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">{jobs.length}+</p>
          <p className="text-muted-foreground">Ish o'rinlari</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">$2,500</p>
          <p className="text-muted-foreground">O'rtacha oylik</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">50+</p>
          <p className="text-muted-foreground">Shaharlar</p>
        </div>
      </div>
    </div>
  )
}
