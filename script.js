// Data
const educationData = [
  {
    id: 1,
    title: "Web Development Asoslari",
    instructor: "Ali Karimov",
    level: "Boshlang'ich",
    price: "50,000 so'm",
    rating: 4.8,
    students: 1250,
    image: "📚",
  },
  {
    id: 2,
    title: "JavaScript Mastery",
    instructor: "Fatima Yusupova",
    level: "O'rta",
    price: "75,000 so'm",
    rating: 4.9,
    students: 2100,
    image: "💻",
  },
  {
    id: 3,
    title: "React.js Advanced",
    instructor: "Sardor Abdullayev",
    level: "Yuqori",
    price: "100,000 so'm",
    rating: 4.7,
    students: 890,
    image: "⚛️",
  },
  {
    id: 4,
    title: "Python Programmasi",
    instructor: "Gulnoza Mirova",
    level: "Boshlang'ich",
    price: "60,000 so'm",
    rating: 4.6,
    students: 1560,
    image: "🐍",
  },
  {
    id: 5,
    title: "Blockchain & Crypto",
    instructor: "Javohir Shodmonov",
    level: "Yuqori",
    price: "120,000 so'm",
    rating: 4.9,
    students: 650,
    image: "⛓️",
  },
  {
    id: 6,
    title: "UI/UX Dizayn",
    instructor: "Nozima Karimova",
    level: "O'rta",
    price: "80,000 so'm",
    rating: 4.8,
    students: 1100,
    image: "🎨",
  },
  {
    id: 7,
    title: "Data Science Basics",
    instructor: "Rustam Qodirjonov",
    level: "Boshlang'ich",
    price: "70,000 so'm",
    rating: 4.7,
    students: 950,
    image: "📊",
  },
  {
    id: 8,
    title: "Mobile App Development",
    instructor: "Zarina Abdullayeva",
    level: "O'rta",
    price: "90,000 so'm",
    rating: 4.8,
    students: 1350,
    image: "📱",
  },
  {
    id: 9,
    title: "AI & Machine Learning",
    instructor: "Kamol Hasanov",
    level: "Yuqori",
    price: "150,000 so'm",
    rating: 4.9,
    students: 520,
    image: "🤖",
  },
  {
    id: 10,
    title: "Digital Marketing",
    instructor: "Dilshoda Rahimova",
    level: "O'rta",
    price: "65,000 so'm",
    rating: 4.6,
    students: 1800,
    image: "📢",
  },
  {
    id: 11,
    title: "Cloud Computing",
    instructor: "Mirjalol Shodmonov",
    level: "Yuqori",
    price: "110,000 so'm",
    rating: 4.8,
    students: 720,
    image: "☁️",
  },
  {
    id: 12,
    title: "Cybersecurity Essentials",
    instructor: "Anora Karimova",
    level: "O'rta",
    price: "85,000 so'm",
    rating: 4.7,
    students: 890,
    image: "🔒",
  },
  {
    id: 13,
    title: "DevOps Fundamentals",
    instructor: "Sherzod Abdullayev",
    level: "Yuqori",
    price: "130,000 so'm",
    rating: 4.8,
    students: 610,
    image: "🔧",
  },
  {
    id: 14,
    title: "Graphic Design Pro",
    instructor: "Yasmin Mirova",
    level: "O'rta",
    price: "75,000 so'm",
    rating: 4.7,
    students: 1200,
    image: "🖼️",
  },
  {
    id: 15,
    title: "SEO & Content Marketing",
    instructor: "Behzod Qodirjonov",
    level: "Boshlang'ich",
    price: "55,000 so'm",
    rating: 4.6,
    students: 1450,
    image: "🔍",
  },
]

const workData = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp",
    type: "Full-time",
    salary: "$3,000-4,000",
    location: "Tashkent",
    applications: 45,
    image: "💼",
  },
  {
    id: 2,
    title: "Freelance Web Designer",
    company: "Creative Studio",
    type: "Freelance",
    salary: "$20-50/hour",
    location: "Remote",
    applications: 120,
    image: "🎨",
  },
  {
    id: 3,
    title: "Python Backend Developer",
    company: "DataSoft",
    type: "Full-time",
    salary: "$2,500-3,500",
    location: "Tashkent",
    applications: 67,
    image: "🐍",
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "DesignHub",
    type: "Part-time",
    salary: "$15-30/hour",
    location: "Remote",
    applications: 89,
    image: "🖌️",
  },
  {
    id: 5,
    title: "Mobile App Developer",
    company: "AppWorks",
    type: "Full-time",
    salary: "$2,800-3,800",
    location: "Tashkent",
    applications: 56,
    image: "📱",
  },
  {
    id: 6,
    title: "Content Writer",
    company: "MediaGroup",
    type: "Freelance",
    salary: "$10-25/hour",
    location: "Remote",
    applications: 200,
    image: "✍️",
  },
  {
    id: 7,
    title: "DevOps Engineer",
    company: "CloudTech",
    type: "Full-time",
    salary: "$3,200-4,200",
    location: "Tashkent",
    applications: 38,
    image: "🔧",
  },
  {
    id: 8,
    title: "Graphic Designer",
    company: "BrandStudio",
    type: "Freelance",
    salary: "$25-60/hour",
    location: "Remote",
    applications: 95,
    image: "🎭",
  },
  {
    id: 9,
    title: "Data Analyst",
    company: "Analytics Pro",
    type: "Full-time",
    salary: "$2,200-3,200",
    location: "Tashkent",
    applications: 72,
    image: "📊",
  },
  {
    id: 10,
    title: "SEO Specialist",
    company: "DigitalMarketing",
    type: "Part-time",
    salary: "$12-28/hour",
    location: "Remote",
    applications: 110,
    image: "🔍",
  },
  {
    id: 11,
    title: "Blockchain Developer",
    company: "CryptoLabs",
    type: "Full-time",
    salary: "$3,500-4,500",
    location: "Tashkent",
    applications: 42,
    image: "⛓️",
  },
  {
    id: 12,
    title: "Video Editor",
    company: "MediaPro",
    type: "Freelance",
    salary: "$15-40/hour",
    location: "Remote",
    applications: 135,
    image: "🎬",
  },
  {
    id: 13,
    title: "QA Engineer",
    company: "SoftwareTech",
    type: "Full-time",
    salary: "$2,000-2,800",
    location: "Tashkent",
    applications: 58,
    image: "✅",
  },
  {
    id: 14,
    title: "Virtual Assistant",
    company: "BusinessHub",
    type: "Part-time",
    salary: "$8-15/hour",
    location: "Remote",
    applications: 180,
    image: "🤝",
  },
  {
    id: 15,
    title: "Copywriter",
    company: "AdAgency",
    type: "Freelance",
    salary: "$12-30/hour",
    location: "Remote",
    applications: 145,
    image: "📝",
  },
  {
    id: 16,
    title: "Full Stack Developer",
    company: "WebSolutions",
    type: "Full-time",
    salary: "$3,000-4,000",
    location: "Tashkent",
    applications: 63,
    image: "💻",
  },
  {
    id: 17,
    title: "Social Media Manager",
    company: "SocialBrand",
    type: "Part-time",
    salary: "$10-20/hour",
    location: "Remote",
    applications: 165,
    image: "📱",
  },
  {
    id: 18,
    title: "Translator",
    company: "LanguageHub",
    type: "Freelance",
    salary: "$15-35/hour",
    location: "Remote",
    applications: 92,
    image: "🌐",
  },
  {
    id: 19,
    title: "Cloud Architect",
    company: "InfraCloud",
    type: "Full-time",
    salary: "$3,800-4,800",
    location: "Tashkent",
    applications: 35,
    image: "☁️",
  },
  {
    id: 20,
    title: "Podcast Producer",
    company: "AudioStudio",
    type: "Freelance",
    salary: "$20-50/hour",
    location: "Remote",
    applications: 78,
    image: "🎙️",
  },
]

const marketplaceData = [
  {
    id: 1,
    title: "Laptop Pro 15",
    category: "Texnika",
    price: "1,200,000 so'm",
    rating: 4.8,
    cashback: "5%",
    image: "💻",
  },
  {
    id: 2,
    title: "Wireless Headphones",
    category: "Aksessuarlar",
    price: "250,000 so'm",
    rating: 4.6,
    cashback: "10%",
    image: "🎧",
  },
  { id: 3, title: "Smart Watch", category: "Texnika", price: "450,000 so'm", rating: 4.7, cashback: "8%", image: "⌚" },
  {
    id: 4,
    title: "Programming Books Bundle",
    category: "Kitoblar",
    price: "180,000 so'm",
    rating: 4.9,
    cashback: "15%",
    image: "📚",
  },
  {
    id: 5,
    title: "USB-C Cable Set",
    category: "Aksessuarlar",
    price: "45,000 so'm",
    rating: 4.5,
    cashback: "12%",
    image: "🔌",
  },
  { id: 6, title: "4K Webcam", category: "Texnika", price: "350,000 so'm", rating: 4.8, cashback: "7%", image: "📷" },
  {
    id: 7,
    title: "Mechanical Keyboard",
    category: "Aksessuarlar",
    price: "280,000 so'm",
    rating: 4.9,
    cashback: "9%",
    image: "⌨️",
  },
  {
    id: 8,
    title: "Design Thinking Book",
    category: "Kitoblar",
    price: "95,000 so'm",
    rating: 4.7,
    cashback: "20%",
    image: "📖",
  },
  {
    id: 9,
    title: "Portable SSD 1TB",
    category: "Texnika",
    price: "380,000 so'm",
    rating: 4.8,
    cashback: "6%",
    image: "💾",
  },
  {
    id: 10,
    title: "Phone Stand",
    category: "Aksessuarlar",
    price: "35,000 so'm",
    rating: 4.4,
    cashback: "15%",
    image: "📱",
  },
  {
    id: 11,
    title: "Monitor 27 inch",
    category: "Texnika",
    price: "650,000 so'm",
    rating: 4.7,
    cashback: "4%",
    image: "🖥️",
  },
  {
    id: 12,
    title: "Startup Guide Book",
    category: "Kitoblar",
    price: "120,000 so'm",
    rating: 4.8,
    cashback: "18%",
    image: "📕",
  },
  {
    id: 13,
    title: "Mouse Pad XL",
    category: "Aksessuarlar",
    price: "55,000 so'm",
    rating: 4.6,
    cashback: "14%",
    image: "🖱️",
  },
  {
    id: 14,
    title: "Tablet 10 inch",
    category: "Texnika",
    price: "800,000 so'm",
    rating: 4.8,
    cashback: "5%",
    image: "📲",
  },
  {
    id: 15,
    title: "Crypto Investing Book",
    category: "Kitoblar",
    price: "140,000 so'm",
    rating: 4.9,
    cashback: "22%",
    image: "📗",
  },
  {
    id: 16,
    title: "Desk Lamp LED",
    category: "Aksessuarlar",
    price: "120,000 so'm",
    rating: 4.7,
    cashback: "11%",
    image: "💡",
  },
  {
    id: 17,
    title: "Graphics Tablet",
    category: "Texnika",
    price: "520,000 so'm",
    rating: 4.8,
    cashback: "6%",
    image: "🖌️",
  },
  {
    id: 18,
    title: "AI & ML Book",
    category: "Kitoblar",
    price: "165,000 so'm",
    rating: 4.9,
    cashback: "19%",
    image: "📘",
  },
  {
    id: 19,
    title: "Cable Organizer",
    category: "Aksessuarlar",
    price: "28,000 so'm",
    rating: 4.5,
    cashback: "16%",
    image: "🧵",
  },
  {
    id: 20,
    title: "Microphone Pro",
    category: "Texnika",
    price: "420,000 so'm",
    rating: 4.8,
    cashback: "7%",
    image: "🎤",
  },
  {
    id: 21,
    title: "Web Design Book",
    category: "Kitoblar",
    price: "110,000 so'm",
    rating: 4.7,
    cashback: "21%",
    image: "📙",
  },
  {
    id: 22,
    title: "Phone Case Premium",
    category: "Aksessuarlar",
    price: "65,000 so'm",
    rating: 4.6,
    cashback: "13%",
    image: "📦",
  },
  { id: 23, title: "Drone 4K", category: "Texnika", price: "2,500,000 so'm", rating: 4.9, cashback: "3%", image: "🚁" },
  {
    id: 24,
    title: "Business Strategy Book",
    category: "Kitoblar",
    price: "135,000 so'm",
    rating: 4.8,
    cashback: "17%",
    image: "📓",
  },
  {
    id: 25,
    title: "Screen Protector Pack",
    category: "Aksessuarlar",
    price: "42,000 so'm",
    rating: 4.5,
    cashback: "14%",
    image: "🛡️",
  },
  {
    id: 26,
    title: "Gaming Laptop",
    category: "Texnika",
    price: "2,200,000 so'm",
    rating: 4.9,
    cashback: "4%",
    image: "🎮",
  },
  {
    id: 27,
    title: "Digital Marketing Book",
    category: "Kitoblar",
    price: "125,000 so'm",
    rating: 4.7,
    cashback: "20%",
    image: "📔",
  },
  {
    id: 28,
    title: "Laptop Stand",
    category: "Aksessuarlar",
    price: "85,000 so'm",
    rating: 4.7,
    cashback: "12%",
    image: "🪑",
  },
  {
    id: 29,
    title: "Action Camera",
    category: "Texnika",
    price: "580,000 so'm",
    rating: 4.8,
    cashback: "6%",
    image: "📹",
  },
  {
    id: 30,
    title: "Productivity Book",
    category: "Kitoblar",
    price: "98,000 so'm",
    rating: 4.6,
    cashback: "19%",
    image: "⏰",
  },
]

const gamingData = [
  { id: 1, title: "Crypto Quest", difficulty: "Easy", reward: "100 MGV", players: 5420, image: "🎮" },
  { id: 2, title: "Trading Tycoon", difficulty: "Medium", reward: "250 MGV", players: 3210, image: "📈" },
  { id: 3, title: "Blockchain Battle", difficulty: "Hard", reward: "500 MGV", players: 1850, image: "⚔️" },
  { id: 4, title: "Puzzle Master", difficulty: "Easy", reward: "75 MGV", players: 6890, image: "🧩" },
  { id: 5, title: "Code Challenge", difficulty: "Hard", reward: "400 MGV", players: 2340, image: "💻" },
  { id: 6, title: "Memory Game", difficulty: "Easy", reward: "50 MGV", players: 8920, image: "🧠" },
  { id: 7, title: "Speed Typing", difficulty: "Medium", reward: "150 MGV", players: 4560, image: "⌨️" },
  { id: 8, title: "Trivia Master", difficulty: "Medium", reward: "200 MGV", players: 5670, image: "🧠" },
  { id: 9, title: "Crypto Miner", difficulty: "Hard", reward: "600 MGV", players: 1230, image: "⛏️" },
  { id: 10, title: "Word Builder", difficulty: "Easy", reward: "80 MGV", players: 7340, image: "📝" },
  { id: 11, title: "Strategy War", difficulty: "Hard", reward: "550 MGV", players: 1670, image: "🎯" },
  { id: 12, title: "Daily Spin", difficulty: "Easy", reward: "120 MGV", players: 9200, image: "🎡" },
]

const leaderboardData = [
  { rank: 1, name: "Sardor Abdullayev", score: 45230, badge: "🏆" },
  { rank: 2, name: "Fatima Yusupova", score: 42150, badge: "🥈" },
  { rank: 3, name: "Gulnoza Mirova", score: 39870, badge: "🥉" },
  { rank: 4, name: "Javohir Shodmonov", score: 37450, badge: "⭐" },
  { rank: 5, name: "Nozima Karimova", score: 35680, badge: "⭐" },
  { rank: 6, name: "Rustam Qodirjonov", score: 33920, badge: "⭐" },
  { rank: 7, name: "Zarina Abdullayeva", score: 31240, badge: "⭐" },
  { rank: 8, name: "Kamol Hasanov", score: 29560, badge: "⭐" },
  { rank: 9, name: "Dilshoda Rahimova", score: 27890, badge: "⭐" },
  { rank: 10, name: "Mirjalol Shodmonov", score: 25340, badge: "⭐" },
]

const financeData = {
  wallet: [
    { name: "Asosiy Hamjamiyat", balance: "2,450,000 so'm", status: "Faol", icon: "💳" },
    { name: "Megaverse Token (MGV)", balance: "15,230 MGV", status: "Faol", icon: "🪙" },
    { name: "Cashback Hamjamiyat", balance: "125,000 so'm", status: "Faol", icon: "💰" },
  ],
  crypto: [
    { name: "Bitcoin", balance: "0.25 BTC", value: "$12,500", change: "+5.2%", icon: "₿" },
    { name: "Ethereum", balance: "2.5 ETH", value: "$5,000", change: "+3.8%", icon: "Ξ" },
    { name: "Megaverse Token", balance: "15,230 MGV", value: "$3,050", change: "+12.5%", icon: "🪙" },
  ],
  investment: [
    { name: "Tech Startup Fund", value: "500,000 so'm", return: "+8.5%", status: "Faol", icon: "🚀" },
    { name: "Crypto Portfolio", value: "1,200,000 so'm", return: "+15.2%", status: "Faol", icon: "📈" },
    { name: "Real Estate Fund", value: "2,000,000 so'm", return: "+6.3%", status: "Faol", icon: "🏢" },
  ],
}

// Functions
function showHome() {
  showPage("home")
  updateNavLinks("")
}

function showModule(module) {
  showPage(module)
  updateNavLinks(module)

  if (module === "education") {
    renderEducation(educationData)
  } else if (module === "work") {
    renderWork(workData)
  } else if (module === "marketplace") {
    renderMarketplace(marketplaceData)
  } else if (module === "gaming") {
    renderGaming(gamingData)
  } else if (module === "finance") {
    renderFinance("wallet")
  }
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active")
  })
  document.getElementById(pageId).classList.add("active")
}

function updateNavLinks(active) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active")
  })
  if (active === "") {
    document.querySelectorAll(".nav-link")[0].classList.add("active")
  }
}

function renderEducation(courses) {
  const container = document.getElementById("educationList")
  container.innerHTML = courses
    .map(
      (course) => `
        <div class="course-card">
            <div class="card-image">${course.image}</div>
            <div class="card-content">
                <div class="card-title">${course.title}</div>
                <div class="card-description">Ustozlik: ${course.instructor}</div>
                <div class="card-meta">
                    <span>${course.level}</span>
                    <span class="card-rating">⭐ ${course.rating}</span>
                </div>
                <div class="card-meta">
                    <span>${course.students} talaba</span>
                    <span class="card-price">${course.price}</span>
                </div>
                <button class="card-button">Ro'yxatdan O'tish</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function renderWork(jobs) {
  const container = document.getElementById("workList")
  container.innerHTML = jobs
    .map(
      (job) => `
        <div class="job-card">
            <div class="card-image">${job.image}</div>
            <div class="card-content">
                <div class="card-title">${job.title}</div>
                <div class="card-description">${job.company}</div>
                <div class="card-meta">
                    <span>${job.type}</span>
                    <span>${job.location}</span>
                </div>
                <div class="card-meta">
                    <span class="card-price">${job.salary}</span>
                    <span>${job.applications} ariza</span>
                </div>
                <button class="card-button">Ariza Yuborish</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function renderMarketplace(products) {
  const container = document.getElementById("marketplaceList")
  container.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <div class="card-image">${product.image}</div>
            <div class="card-content">
                <div class="card-title">${product.title}</div>
                <div class="card-description">${product.category}</div>
                <div class="card-meta">
                    <span class="card-rating">⭐ ${product.rating}</span>
                    <span>${product.cashback} Cashback</span>
                </div>
                <div class="card-price">${product.price}</div>
                <button class="card-button">Sotib Olish</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function renderGaming(games) {
  const container = document.getElementById("gamingContent")
  container.innerHTML = games
    .map(
      (game) => `
        <div class="game-card">
            <div class="card-image">${game.image}</div>
            <div class="card-content">
                <div class="card-title">${game.title}</div>
                <div class="card-description">Qiyinlik: ${game.difficulty}</div>
                <div class="card-meta">
                    <span>${game.players} o'yinchi</span>
                    <span class="card-price">${game.reward}</span>
                </div>
                <button class="card-button">O'yna</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function renderFinance(tab) {
  const container = document.getElementById("financeContent")
  const data = financeData[tab]

  if (tab === "wallet") {
    container.innerHTML = data
      .map(
        (item) => `
            <div class="wallet-card">
                <div class="wallet-header">
                    <span style="font-size: 2rem;">${item.icon}</span>
                    <span class="wallet-name">${item.name}</span>
                </div>
                <div class="wallet-balance">${item.balance}</div>
                <div class="wallet-status">Status: ${item.status}</div>
                <button class="card-button" style="margin-top: 1rem;">Batafsil</button>
            </div>
        `,
      )
      .join("")
  } else if (tab === "crypto") {
    container.innerHTML = data
      .map(
        (item) => `
            <div class="crypto-card">
                <div class="crypto-header">
                    <span style="font-size: 2rem;">${item.icon}</span>
                    <span class="crypto-name">${item.name}</span>
                </div>
                <div class="crypto-balance">${item.balance}</div>
                <div class="card-meta">
                    <span>${item.value}</span>
                    <span style="color: var(--accent);">${item.change}</span>
                </div>
                <button class="card-button" style="margin-top: 1rem;">Sotish</button>
            </div>
        `,
      )
      .join("")
  } else if (tab === "investment") {
    container.innerHTML = data
      .map(
        (item) => `
            <div class="investment-card">
                <div class="wallet-header">
                    <span style="font-size: 2rem;">${item.icon}</span>
                    <span class="investment-name">${item.name}</span>
                </div>
                <div class="investment-value">${item.value}</div>
                <div class="card-meta">
                    <span>Qaytim: ${item.return}</span>
                    <span>${item.status}</span>
                </div>
                <button class="card-button" style="margin-top: 1rem;">Batafsil</button>
            </div>
        `,
      )
      .join("")
  }
}

function switchFinanceTab(tab) {
  document.querySelectorAll(".finance-tabs .tab-btn").forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")
  renderFinance(tab)
}

function switchGamingTab(tab) {
  document.querySelectorAll(".gaming-tabs .tab-btn").forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  const container = document.getElementById("gamingContent")

  if (tab === "games") {
    renderGaming(gamingData)
  } else if (tab === "leaderboard") {
    container.innerHTML = leaderboardData
      .map(
        (item) => `
            <div class="leaderboard-item">
                <div class="leaderboard-rank">${item.badge} #${item.rank}</div>
                <div class="leaderboard-info">
                    <div class="leaderboard-name">${item.name}</div>
                    <div class="leaderboard-score">${item.score.toLocaleString()} ball</div>
                </div>
            </div>
        `,
      )
      .join("")
  } else if (tab === "rewards") {
    container.innerHTML = `
            <div class="reward-card">
                <div style="font-size: 2rem; margin-bottom: 1rem;">🎁</div>
                <div class="card-title">Kunlik Bonus</div>
                <div class="card-price">+100 MGV</div>
                <button class="card-button" style="margin-top: 1rem;">Olish</button>
            </div>
            <div class="reward-card">
                <div style="font-size: 2rem; margin-bottom: 1rem;">🏆</div>
                <div class="card-title">Haftalik Mukofot</div>
                <div class="card-price">+500 MGV</div>
                <button class="card-button" style="margin-top: 1rem;">Olish</button>
            </div>
            <div class="reward-card">
                <div style="font-size: 2rem; margin-bottom: 1rem;">👑</div>
                <div class="card-title">Oylik Grand Prize</div>
                <div class="card-price">+5,000 MGV</div>
                <button class="card-button" style="margin-top: 1rem;">Olish</button>
            </div>
        `
  }
}

function filterEducation() {
  const search = document.getElementById("educationSearch").value.toLowerCase()
  const level = document.getElementById("educationFilter").value

  const filtered = educationData.filter(
    (course) =>
      (course.title.toLowerCase().includes(search) || course.instructor.toLowerCase().includes(search)) &&
      (!level || course.level === level),
  )

  renderEducation(filtered)
}

function filterWork() {
  const search = document.getElementById("workSearch").value.toLowerCase()
  const type = document.getElementById("workFilter").value

  const filtered = workData.filter(
    (job) =>
      (job.title.toLowerCase().includes(search) || job.company.toLowerCase().includes(search)) &&
      (!type || job.type === type),
  )

  renderWork(filtered)
}

function filterMarketplace() {
  const search = document.getElementById("marketplaceSearch").value.toLowerCase()
  const category = document.getElementById("marketplaceFilter").value

  const filtered = marketplaceData.filter(
    (product) => product.title.toLowerCase().includes(search) && (!category || product.category === category),
  )

  renderMarketplace(filtered)
}

// Initial render
document.addEventListener("DOMContentLoaded", () => {
  renderEducation(educationData)
  renderWork(workData)
  renderMarketplace(marketplaceData)
  renderGaming(gamingData)
  renderFinance("wallet")
})
