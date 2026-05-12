"use client"

import {
  Wallet,
  TrendingUp,
  ShoppingBag,
  Users
} from "lucide-react"

type Props = {
  totalIncome: number
  totalExpense: number
  totalOrders: number
  totalCustomers: number
}

export default function ExpenseKPI({
  totalIncome,
  totalExpense,
  totalOrders,
  totalCustomers
}: Props) {

  const profit =
    totalIncome - totalExpense

  const cards = [
    {
      title: "Total Pendapatan",
      value: `Rp ${totalIncome.toLocaleString("id-ID")}`,
      icon: Wallet,
      color: "bg-green-500"
    },

    {
      title: "Profit Bersih",
      value: `Rp ${profit.toLocaleString("id-ID")}`,
      icon: TrendingUp,
      color: "bg-blue-500"
    },

    {
      title: "Total Order",
      value: totalOrders,
      icon: ShoppingBag,
      color: "bg-orange-500"
    },

    {
      title: "Pelanggan",
      value: totalCustomers,
      icon: Users,
      color: "bg-purple-500"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

      {cards.map((card, i) => {

        const Icon = card.icon

        return (

          <div
            key={i}
            className="
              bg-white
              rounded-3xl
              shadow
              p-6
              border
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3">
                  {card.value}
                </h2>

              </div>

              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-white
                  ${card.color}
                `}
              >

                <Icon size={28} />

              </div>

            </div>

          </div>

        )
      })}

    </div>
  )
}