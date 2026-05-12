"use client"

import {
  Wallet,
  QrCode,
  Landmark,
  CreditCard,
  Clock3
} from "lucide-react"

type Expense = {
  id: string
  title: string
  category: string
  amount: number
  payment_method: string
  created_at: string
}

type Props = {
  expenses: Expense[]
}

export default function ExpenseRecentActivity({
  expenses
}: Props) {

  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // PAYMENT ICON
  // =========================================

  const paymentIcon = (
    method: string
  ) => {

    switch (method?.toLowerCase()) {

      case "cash":
        return (
          <Wallet
            size={18}
            className="text-green-600"
          />
        )

      case "qris":
        return (
          <QrCode
            size={18}
            className="text-blue-600"
          />
        )

      case "transfer":
        return (
          <Landmark
            size={18}
            className="text-purple-600"
          />
        )

      case "e-wallet":
        return (
          <CreditCard
            size={18}
            className="text-orange-600"
          />
        )

      default:
        return (
          <Wallet
            size={18}
            className="text-gray-500"
          />
        )
    }
  }

  // =========================================
  // SORT DESC
  // =========================================

  const recentExpenses = [...expenses]
    .sort((a, b) =>
      new Date(b.created_at).getTime() -
      new Date(a.created_at).getTime()
    )
    .slice(0, 10)

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Aktivitas Pengeluaran
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Riwayat pengeluaran terbaru
          </p>

        </div>

      </div>

      {/* EMPTY */}
      {recentExpenses.length === 0 ? (

        <div className="py-16 text-center">

          <div className="flex justify-center mb-4">
            <Clock3
              size={50}
              className="text-gray-300"
            />
          </div>

          <p className="text-gray-400">
            Belum ada pengeluaran
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {recentExpenses.map((item) => (

            <div
              key={item.id}
              className="
                border
                rounded-2xl
                p-4
                hover:bg-gray-50
                transition
              "
            >

              <div className="flex justify-between items-start">

                {/* LEFT */}
                <div className="space-y-2">

                  {/* TITLE */}
                  <div className="flex items-center gap-2">

                    {paymentIcon(
                      item.payment_method
                    )}

                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>

                  </div>

                  {/* CATEGORY */}
                  <div
                    className="
                      inline-flex
                      px-3
                      py-1
                      rounded-xl
                      bg-red-100
                      text-red-600
                      text-xs
                      font-medium
                    "
                  >
                    {item.category}
                  </div>

                  {/* DATE */}
                  <p className="text-sm text-gray-400">

                    {new Date(
                      item.created_at
                    ).toLocaleString("id-ID")}

                  </p>

                </div>

                {/* RIGHT */}
                <div className="text-right">

                  <p className="text-2xl font-bold text-red-500">

                    Rp {rupiah(item.amount)}

                  </p>

                  <p className="text-xs text-gray-400 mt-1 uppercase">

                    {item.payment_method}

                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}