"use client"

import {
  TrendingDown,
  Wallet,
  BadgeDollarSign,
  CalendarDays
} from "lucide-react"

type Props = {
  totalExpense: number
  todayExpense: number
  monthExpense: number
  yearExpense: number
}

export default function ExpenseStats({
  totalExpense,
  todayExpense,
  monthExpense,
  yearExpense
}: Props) {

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  const cards = [
    {
      title: "Total Pengeluaran",
      value: totalExpense,
      icon: TrendingDown,
      color: "bg-red-500"
    },

    {
      title: "Hari Ini",
      value: todayExpense,
      icon: CalendarDays,
      color: "bg-orange-500"
    },

    {
      title: "Bulan Ini",
      value: monthExpense,
      icon: Wallet,
      color: "bg-blue-600"
    },

    {
      title: "Tahun Ini",
      value: yearExpense,
      icon: BadgeDollarSign,
      color: "bg-green-600"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

      {cards.map((card, i) => {

        const Icon = card.icon

        return (

          <div
            key={i}
            className={`
              ${card.color}
              text-white
              rounded-3xl
              p-6
              shadow-lg
            `}
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm opacity-80">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3">
                  Rp {rupiah(card.value)}
                </h2>

              </div>

              <div className="bg-white/20 p-4 rounded-2xl">

                <Icon size={32} />

              </div>

            </div>

          </div>

        )
      })}

    </div>
  )
}