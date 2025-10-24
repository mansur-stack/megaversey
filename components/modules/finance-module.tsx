"use client"

import { TrendingUp, Wallet, PieChart, ArrowUpRight, ArrowDownLeft } from "lucide-react"
import { useState } from "react"

export default function FinanceModule() {
  const wallet = {
    balance: "2,500,000",
    currency: "so'm",
    tokens: 1250,
    crypto: 0.5,
    monthlyIncome: "3,500,000",
    monthlyExpense: "1,200,000",
  }

  const transactions = [
    {
      id: 1,
      type: "income",
      description: "Kurs to'lovini oldi",
      amount: "+500,000",
      date: "2024-10-20",
      category: "Daromad",
    },
    {
      id: 2,
      type: "expense",
      description: "Marketplace xaridlari",
      amount: "-150,000",
      date: "2024-10-19",
      category: "Xarid",
    },
    {
      id: 3,
      type: "income",
      description: "Freelance proyekti",
      amount: "+1,200,000",
      date: "2024-10-18",
      category: "Daromad",
    },
    {
      id: 4,
      type: "expense",
      description: "O'yin hordiqlarini sotib oldi",
      amount: "-75,000",
      date: "2024-10-17",
      category: "Xarid",
    },
    {
      id: 5,
      type: "income",
      description: "Token reward",
      amount: "+250,000",
      date: "2024-10-16",
      category: "Daromad",
    },
    {
      id: 6,
      type: "expense",
      description: "Kurs to'lovi",
      amount: "-80,000",
      date: "2024-10-15",
      category: "Ta'lim",
    },
    {
      id: 7,
      type: "income",
      description: "Cashback oldi",
      amount: "+45,000",
      date: "2024-10-14",
      category: "Daromad",
    },
    {
      id: 8,
      type: "expense",
      description: "Aksessuarlar xaridi",
      amount: "-320,000",
      date: "2024-10-13",
      category: "Xarid",
    },
  ]

  const investments = [
    {
      id: 1,
      name: "Megaverse Token",
      amount: "1,250",
      value: "1,250,000",
      change: "+12.5%",
      icon: "💎",
    },
    {
      id: 2,
      name: "Bitcoin",
      amount: "0.5",
      value: "2,500,000",
      change: "+8.3%",
      icon: "₿",
    },
    {
      id: 3,
      name: "Ethereum",
      amount: "2.5",
      value: "750,000",
      change: "+5.2%",
      icon: "Ξ",
    },
  ]

  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">Moliya Moduli</h1>
        <p className="text-muted-foreground">Pul va token bilan ishlash</p>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex gap-2 border-b border-border">
        {["overview", "transactions", "investments"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-semibold transition-all ${
              activeTab === tab
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "overview" && "Umumiy Ko'rinish"}
            {tab === "transactions" && "Tranzaksiyalar"}
            {tab === "investments" && "Investitsiyalar"}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <>
          {/* Wallet Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Main Wallet */}
            <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-8 text-primary-foreground glow-effect">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-semibold">Asosiy Hamyon</h3>
                <Wallet className="w-6 h-6" />
              </div>
              <div className="mb-8">
                <p className="text-sm opacity-80 mb-2">Balans</p>
                <p className="text-4xl font-bold">{wallet.balance}</p>
                <p className="text-sm opacity-80">{wallet.currency}</p>
              </div>
              <div className="flex gap-4">
                <button className="flex-1 px-4 py-2 bg-primary-foreground text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity">
                  Yuborish
                </button>
                <button className="flex-1 px-4 py-2 bg-primary-foreground/20 rounded-lg font-semibold hover:bg-primary-foreground/30 transition-colors">
                  Qabul Qilish
                </button>
              </div>
            </div>

            {/* Tokens & Crypto */}
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Megaverse Tokenlari</h3>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text mb-2">{wallet.tokens}</p>
                <p className="text-sm text-muted-foreground">Qiymat: 1,250,000 so'm</p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Kripto</h3>
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text mb-2">{wallet.crypto} BTC</p>
                <p className="text-sm text-muted-foreground">Qiymat: 2,500,000 so'm</p>
              </div>
            </div>
          </div>

          {/* Monthly Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Oylik Daromad</h3>
                <ArrowUpRight className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold gradient-text">{wallet.monthlyIncome}</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Oylik Xarajat</h3>
                <ArrowDownLeft className="w-5 h-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold text-destructive">{wallet.monthlyExpense}</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Sof Daromad</h3>
                <PieChart className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold gradient-text">2,300,000</p>
            </div>
          </div>
        </>
      )}

      {/* Transactions Tab */}
      {activeTab === "transactions" && (
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-6">So'nggi Tranzaksiyalar</h3>
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === "income" ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {tx.type === "income" ? (
                      <ArrowDownLeft className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{tx.description}</p>
                    <p className="text-sm text-muted-foreground">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-bold text-lg ${tx.type === "income" ? "text-primary" : "text-destructive"}`}>
                  {tx.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Investments Tab */}
      {activeTab === "investments" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {investments.map((inv) => (
              <div
                key={inv.id}
                className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{inv.icon}</span>
                  <span className="text-sm font-semibold text-primary">{inv.change}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{inv.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{inv.amount}</p>
                <p className="text-2xl font-bold gradient-text">{inv.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Investitsiya Tavsiyalari</h3>
            <div className="space-y-3">
              {[
                { name: "Megaverse Token", risk: "O'rta", return: "+15% oyiga" },
                { name: "Stablecoin", risk: "Past", return: "+5% oyiga" },
                { name: "Growth Fund", risk: "Yuqori", return: "+25% oyiga" },
              ].map((rec, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                  <div>
                    <p className="font-semibold text-foreground">{rec.name}</p>
                    <p className="text-sm text-muted-foreground">Risk: {rec.risk}</p>
                  </div>
                  <p className="font-bold text-primary">{rec.return}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
