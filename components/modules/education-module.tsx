"use client"

import { Star, Users, Clock, BookOpen, Award } from "lucide-react"
import { useState } from "react"

export default function EducationModule() {
  const courses = [
    {
      id: 1,
      title: "Web Development",
      instructor: "Ali Karimov",
      rating: 4.9,
      students: 2500,
      duration: "40 soat",
      price: "50,000 so'm",
      level: "Boshlang'ich",
      image: "/web-development-course.jpg",
    },
    {
      id: 2,
      title: "Blockchain & Crypto",
      instructor: "Fatima Yusupova",
      rating: 4.8,
      students: 1800,
      duration: "35 soat",
      price: "60,000 so'm",
      level: "O'rta",
      image: "/blockchain-cryptocurrency.jpg",
    },
    {
      id: 3,
      title: "AI & Machine Learning",
      instructor: "Javohir Mirza",
      rating: 4.95,
      students: 3200,
      duration: "50 soat",
      price: "80,000 so'm",
      level: "Yuqori",
      image: "/artificial-intelligence-ml.jpg",
    },
    {
      id: 4,
      title: "Digital Marketing",
      instructor: "Gulnoza Shodmonova",
      rating: 4.7,
      students: 1500,
      duration: "25 soat",
      price: "40,000 so'm",
      level: "Boshlang'ich",
      image: "/digital-marketing.jpg",
    },
    {
      id: 5,
      title: "React.js Advanced",
      instructor: "Sardor Abdullayev",
      rating: 4.92,
      students: 2100,
      duration: "45 soat",
      price: "55,000 so'm",
      level: "O'rta",
      image: "/react-advanced.jpg",
    },
    {
      id: 6,
      title: "Python for Data Science",
      instructor: "Nozima Karimova",
      rating: 4.88,
      students: 2800,
      duration: "48 soat",
      price: "65,000 so'm",
      level: "O'rta",
      image: "/python-data-science.jpg",
    },
    {
      id: 7,
      title: "UI/UX Design Masterclass",
      instructor: "Kamol Rakhimov",
      rating: 4.85,
      students: 1900,
      duration: "36 soat",
      price: "52,000 so'm",
      level: "Boshlang'ich",
      image: "/ui-ux-design-concept.png",
    },
    {
      id: 8,
      title: "Mobile App Development",
      instructor: "Dilshod Mirzoev",
      rating: 4.91,
      students: 2400,
      duration: "42 soat",
      price: "58,000 so'm",
      level: "O'rta",
      image: "/mobile-app-development.jpg",
    },
    {
      id: 9,
      title: "Cloud Computing & AWS",
      instructor: "Rustam Shodmonov",
      rating: 4.87,
      students: 1700,
      duration: "38 soat",
      price: "70,000 so'm",
      level: "Yuqori",
      image: "/cloud-computing-aws.jpg",
    },
    {
      id: 10,
      title: "Cybersecurity Basics",
      instructor: "Zarina Abdullayeva",
      rating: 4.89,
      students: 1600,
      duration: "32 soat",
      price: "62,000 so'm",
      level: "O'rta",
      image: "/cybersecurity-network.png",
    },
    {
      id: 11,
      title: "Business Analytics",
      instructor: "Akmal Khusainov",
      rating: 4.84,
      students: 1400,
      duration: "28 soat",
      price: "48,000 so'm",
      level: "Boshlang'ich",
      image: "/business-analytics.jpg",
    },
    {
      id: 12,
      title: "Graphic Design Pro",
      instructor: "Laylo Karimova",
      rating: 4.86,
      students: 2000,
      duration: "40 soat",
      price: "54,000 so'm",
      level: "O'rta",
      image: "/graphic-design.jpg",
    },
    {
      id: 13,
      title: "SEO & Content Strategy",
      instructor: "Bakhrom Shodmonov",
      rating: 4.83,
      students: 1300,
      duration: "24 soat",
      price: "42,000 so'm",
      level: "Boshlang'ich",
      image: "/seo-content.jpg",
    },
    {
      id: 14,
      title: "DevOps Engineering",
      instructor: "Timur Abdullayev",
      rating: 4.9,
      students: 1200,
      duration: "44 soat",
      price: "75,000 so'm",
      level: "Yuqori",
      image: "/devops-engineering.jpg",
    },
    {
      id: 15,
      title: "Entrepreneurship 101",
      instructor: "Sherzod Karimov",
      rating: 4.82,
      students: 1100,
      duration: "20 soat",
      price: "38,000 so'm",
      level: "Boshlang'ich",
      image: "/entrepreneurship-concept.png",
    },
  ]

  const [selectedLevel, setSelectedLevel] = useState("Barcha")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCourses = courses.filter((course) => {
    const matchesLevel = selectedLevel === "Barcha" || course.level === selectedLevel
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesLevel && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">O'qish Moduli</h1>
        <p className="text-muted-foreground">Eng yaxshi kurslarni tanlang va yangi kasb o'rganing</p>
      </div>

      {/* Search & Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Kurs qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
          />
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold">
            Qidirish
          </button>
        </div>

        {/* Level Filter */}
        <div className="flex gap-2 flex-wrap">
          {["Barcha", "Boshlang'ich", "O'rta", "Yuqori"].map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedLevel === level
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-card border border-border rounded-2xl overflow-hidden card-hover hover:border-primary transition-all"
          >
            <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-40 object-cover" />
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold text-foreground flex-1">{course.title}</h3>
                <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded">
                  {course.level}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Ustozlik: {course.instructor}</p>

              <div className="flex items-center gap-3 mb-4 text-sm flex-wrap">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-semibold">{course.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-primary" />
                  <span>{course.students}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{course.duration}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-bold gradient-text">{course.price}</span>
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold text-sm">
                  Ro'yxatdan O't
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">{courses.length}+</p>
          <p className="text-muted-foreground">Kurslar</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <Users className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">50,000+</p>
          <p className="text-muted-foreground">Talabalar</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <Award className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-3xl font-bold gradient-text mb-2">95%</p>
          <p className="text-muted-foreground">Muvaffaqiyat Darajasi</p>
        </div>
      </div>
    </div>
  )
}
