"use client"

import { Trophy, Zap, Gift, Flame } from "lucide-react"
import { useState } from "react"

export default function GamingModule() {
  const games = [
    {
      id: 1,
      title: "Mega Quest",
      description: "Sarguzasht o'yini",
      reward: "10,000 token",
      icon: "🎮",
      players: 5200,
      difficulty: "O'rta",
    },
    {
      id: 2,
      title: "Crypto Miner",
      description: "Kripto qazib olish",
      reward: "5,000 token",
      icon: "⛏️",
      players: 3100,
      difficulty: "Oson",
    },
    {
      id: 3,
      title: "Brain Battle",
      description: "Aqli o'yinlar",
      reward: "7,500 token",
      icon: "🧠",
      players: 4800,
      difficulty: "Qiyin",
    },
    {
      id: 4,
      title: "Speed Race",
      description: "Tezlik o'yini",
      reward: "8,000 token",
      icon: "🏎️",
      players: 6200,
      difficulty: "O'rta",
    },
    {
      id: 5,
      title: "Puzzle Master",
      description: "Jumboqlarni yechish",
      reward: "6,500 token",
      icon: "🧩",
      players: 3900,
      difficulty: "O'rta",
    },
    {
      id: 6,
      title: "Space Shooter",
      description: "Kosmik o'yini",
      reward: "9,000 token",
      icon: "🚀",
      players: 5600,
      difficulty: "Qiyin",
    },
    {
      id: 7,
      title: "Treasure Hunt",
      description: "Xazina qidirish",
      reward: "7,000 token",
      icon: "🗺️",
      players: 4200,
      difficulty: "O'rta",
    },
    {
      id: 8,
      title: "Word Challenge",
      description: "So'z o'yini",
      reward: "5,500 token",
      icon: "📝",
      players: 2800,
      difficulty: "Oson",
    },
    {
      id: 9,
      title: "Memory Game",
      description: "Xotira o'yini",
      reward: "6,000 token",
      icon: "🧠",
      players: 3500,
      difficulty: "Oson",
    },
    {
      id: 10,
      title: "Dice Roller",
      description: "Zarni tashlash",
      reward: "4,500 token",
      icon: "🎲",
      players: 2200,
      difficulty: "Oson",
    },
    {
      id: 11,
      title: "Card Master",
      description: "Karta o'yini",
      reward: "8,500 token",
      icon: "🃏",
      players: 4100,
      difficulty: "O'rta",
    },
    {
      id: 12,
      title: "Trivia King",
      description: "Bilim o'yini",
      reward: "7,500 token",
      icon: "👑",
      players: 3800,
      difficulty: "Qiyin",
    },
  ]

  const leaderboard = [
    { rank: 1, name: "Ali Karimov", points: 250000, reward: "🥇", streak: 45 },
    { rank: 2, name: "Fatima Yusupova", points: 225000, reward: "🥈", streak: 38 },
    { rank: 3, name: "Javohir Mirza", points: 200000, reward: "🥉", streak: 32 },
    { rank: 4, name: "Gulnoza Shodmonova", points: 185000, reward: "4️⃣", streak: 28 },
    { rank: 5, name: "Sardor Abdullayev", points: 175000, reward: "5️⃣", streak: 25 },
    { rank: 6, name: "Nozima Karimova", points: 165000, reward: "6️⃣", streak: 22 },
    { rank: 7, name: "Kamol Rakhimov", points: 155000, reward: "7️⃣", streak: 20 },
    { rank: 8, name: "Dilshod Mirzoev", points: 145000, reward: "8️⃣", streak: 18 },
    { rank: 9, name: "Rustam Shodmonov", points: 135000, reward: "9️⃣", streak: 15 },
    { rank: 10, name: "Zarina Abdullayeva", points: 125000, reward: "🔟", streak: 12 },
  ]

  const [selectedDifficulty, setSelectedDifficulty] = useState("Barcha")

  const filteredGames = games.filter(
    (game) => selectedDifficulty === "Barcha" || game.difficulty === selectedDifficulty,
  )

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">O'yin Moduli</h1>
        <p className="text-muted-foreground">O'yin o'ynang va hordiq chiqaring</p>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-card border border-border rounded-2xl p-6 glow-effect">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Sizning Ballingiz</h3>
            <Trophy className="w-6 h-6 text-primary" />
          </div>
          <p className="text-4xl font-bold gradient-text">45,000</p>
          <p className="text-sm text-muted-foreground mt-2">Top 100 da</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 glow-effect">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Bugungi Hordiq</h3>
            <Gift className="w-6 h-6 text-primary" />
          </div>
          <p className="text-4xl font-bold gradient-text">2,500</p>
          <p className="text-sm text-muted-foreground mt-2">Token</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 glow-effect">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Streyk</h3>
            <Flame className="w-6 h-6 text-primary" />
          </div>
          <p className="text-4xl font-bold gradient-text">7</p>
          <p className="text-sm text-muted-foreground mt-2">Kun</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 glow-effect">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">O'yinlar O'ynadi</h3>
            <Zap className="w-6 h-6 text-primary" />
          </div>
          <p className="text-4xl font-bold gradient-text">156</p>
          <p className="text-sm text-muted-foreground mt-2">Jami</p>
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="mb-8 flex gap-2 flex-wrap">
        {["Barcha", "Oson", "O'rta", "Qiyin"].map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => setSelectedDifficulty(difficulty)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              selectedDifficulty === difficulty
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-foreground hover:border-primary"
            }`}
          >
            {difficulty}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary transition-all"
          >
            <div className="text-5xl mb-4">{game.icon}</div>
            <h3 className="text-xl font-bold text-foreground mb-2">{game.title}</h3>
            <p className="text-muted-foreground mb-3">{game.description}</p>

            <div className="flex items-center gap-4 mb-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">👥</span>
                <span>{game.players}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">⚡</span>
                <span>{game.difficulty}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold gradient-text">{game.reward}</span>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold text-sm">
                O'ynash
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-2xl font-bold mb-6">Top 10 Reyting Jadvali</h3>
        <div className="space-y-3">
          {leaderboard.map((user) => (
            <div
              key={user.rank}
              className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <span className="text-2xl">{user.reward}</span>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{user.name}</p>
                  <p className="text-sm text-muted-foreground">Streyk: {user.streak} kun</p>
                </div>
              </div>
              <p className="text-lg font-bold gradient-text">{user.points.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
